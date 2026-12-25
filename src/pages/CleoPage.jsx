import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useSubscriptionAccess } from '@/hooks/useSubscriptionAccess';
import { FEATURES } from '@/constants/subscriptionTiers';
import CleoSidebar from '@/components/cleo/CleoSidebar';
import CleoActivitySystem from '@/components/cleo/CleoActivitySystem';
import ContextPanel from '@/components/cleo/ContextPanel';
import { Loader2, Menu } from 'lucide-react';
import CleoUpgradePrompt from '@/components/CleoUpgradePrompt';
import { cleoService } from '@/services/cleoService';
import { cleoEngine } from '@/services/cleoEngine';
import { loadPreferences } from '@/components/cleo/CleoPreferencesModal';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LoadingFallback from '@/components/LoadingFallback';
import { interviewPrefill } from '@/services/interviewPrefill';
import { textToSpeechService } from '@/services/textToSpeechService';
import { plainText } from '@/utils/markdownUtils';

// Lazy Load Heavy Components
const ChatInterface = lazy(() => import('@/components/cleo/ChatInterface'));
const CleoProfileBuilder = lazy(() => import('@/components/cleo/CleoProfileBuilder'));

// Suggestions that name another page open it instead of being sent as a message
const SUGGESTION_ROUTES = {
  'Passer le test RIASEC': '/test-orientation',
  'Lancer le simulateur': '/interview',
};

const CleoPage = () => {
  const { hasAccess, loading: subLoading } = useSubscriptionAccess();
  const { userProfile, refreshProfile } = useAuth();
  const { toast } = useToast();
  
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [showProfileBuilder, setShowProfileBuilder] = useState(false);
  const [contextPanelOpen, setContextPanelOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sessionsVersion, setSessionsVersion] = useState(0); // bumped to refresh the list
  const [activeTab, setActiveTab] = useState('chat');
  const navigate = useNavigate();
  
  // New State for Intelligent System
  const [cleoState, setCleoState] = useState('neutral');
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);

  // Initialize Engine on Load
  // Note: analyzeCoherence.issues flags routine profile-completeness gaps
  // (no main_goal, few skills listed) that apply to most fresh profiles —
  // not an actual risk, so it must not drive the red "Alerte" cleoState.
  // 'alert' is reserved for genuine risks (see handleSendMessage below).
  useEffect(() => {
    if (userProfile?.id) {
      cleoEngine.analyzeCoherence(userProfile);
    }
  }, [userProfile]);

  // The discussion on screen. A reply that comes back after the user opened
  // another one must not be added to it.
  const conversationRef = useRef({ id: null });

  const openConversation = (sessionId) => {
    textToSpeechService.stop();
    conversationRef.current = { id: sessionId };
    setActiveSessionId(sessionId);
    setMessages([]);
    setIsLoading(false);
    setIsHistoryLoading(false);
    setCleoState('neutral');
    setActiveTab('chat');
    setMobileSidebarOpen(false);
    return conversationRef.current;
  };

  useEffect(() => () => textToSpeechService.stop(), []);

  const handleSelectSession = async (sessionId) => {
    const conversation = openConversation(sessionId);
    setIsHistoryLoading(true);
    try {
        const history = await cleoService.getHistory(sessionId);
        if (conversationRef.current === conversation) setMessages(history);
    } catch (e) {
        toast({variant:"destructive", title: "Erreur", description: "Impossible de charger la discussion"});
    } finally {
        if (conversationRef.current === conversation) setIsHistoryLoading(false);
    }
  };

  const handleSendMessage = async (text) => {
    const content = text || inputValue;
    if (!content.trim() || isLoading || isHistoryLoading) return;

    const conversation = conversationRef.current;
    // Also true when the user left this discussion and came back to it
    const isOnScreen = () => conversationRef.current === conversation
      || (!!conversation.id && conversationRef.current.id === conversation.id);

    // UI Update
    const userMsg = { id: Date.now(), role: 'user', content, created_at: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);
    setCleoState('thinking');
    textToSpeechService.stop();

    try {
      if (!conversation.id) {
        const session = await cleoService.createSession(userProfile.id);
        conversation.id = session.id;
        if (isOnScreen()) setActiveSessionId(session.id);
      }

      // Check for risks in user input
      const risks = cleoEngine.detectRisks([...messages, userMsg]);
      
      // Read current preferences for this message
      const prefs = loadPreferences();
      const responseStyle = ['concise', 'detailed'].includes(prefs.responseStyle) ? prefs.responseStyle : 'normal';

      // Send to backend
      const response = await cleoService.sendMessage(
        userProfile.id,
        conversation.id,
        content,
        messages,
        { profile: userProfile, risks, responseStyle, autoProfileUpdate: prefs.autoProfileUpdate, memory: prefs.memory },
        prefs.defaultMode
      );

      // Not refreshSubscription(): it puts the whole app back on its loading
      // screen, which unmounts this page and loses the discussion.
      if (response.didUpdateProfile) await refreshProfile();
      setSessionsVersion(v => v + 1);

      if (!isOnScreen()) return;

      if (response.didUpdateProfile) {
        setCleoState('action'); // Profile updated -> Action state
        setTimeout(() => setCleoState(s => (s === 'action' ? 'neutral' : s)), 3000);
      } else {
        setCleoState(risks.length > 0 ? 'empathy' : 'neutral');
      }

      // Construct AI Message with rich widgets
      const widgets = [...(response.widgets || [])];
      
      // Inject local engine widgets if needed (e.g., if risk detected)
      if (risks.length > 0) {
        widgets.push({ type: 'risk', data: risks[0] });
      }

      const aiMsg = { 
        id: Date.now() + 1, 
        role: 'assistant', 
        content: response.reply, 
        widgets: widgets,
        choices: response.suggestions?.map(s => ({ label: s, value: s })) || [],
        created_at: new Date().toISOString() 
      };
      
      setMessages(prev => {
        // Already there if the history was reloaded in the meantime
        const last = prev[prev.length - 1];
        const shown = last?.role === 'assistant' && last.content === aiMsg.content && conversationRef.current !== conversation;
        return shown ? prev : [...prev, aiMsg];
      });

      if (prefs.readAloud && response.reply) {
        textToSpeechService.speak(plainText(response.reply)).catch(() => {});
      }

    } catch (error) {
      console.error("Cleo Error:", error);
      if (!isOnScreen()) return;
      const errorMsg = { id: Date.now() + 1, role: 'assistant', content: "Désolée, je rencontre un problème de connexion. Réessaie dans un instant." };
      setMessages(prev => [...prev, errorMsg]);
      setCleoState('alert');
    } finally {
      if (isOnScreen()) setIsLoading(false);
    }
  };

  // Handle Interactive Clicks (Buttons, Action Plans)
  const handleInteraction = (type, value) => {
    if (type === 'choice') {
      if (SUGGESTION_ROUTES[value]) navigate(SUGGESTION_ROUTES[value]);
      else handleSendMessage(value);
    } else if (type === 'start_plan') {
      toast({ title: "Plan d'action activé", description: "Les tâches ont été ajoutées à ton tableau de bord." });
      setCleoState('action');
    }
  };

  const handleStartActivity = (activity) => {
    // Job-interview practice lives in the AI interview simulator (/interview);
    // other role plays (meeting, sales, salary talk…) happen in the chat.
    if (activity.type === 'simulation' && /entretien|présenter/i.test(activity.title || '')) {
      interviewPrefill.save({
        title: userProfile?.main_goal || userProfile?.job_title || '',
        focus: /présenter/i.test(activity.title) ? 'pitch' : 'complete',
      });
      navigate('/interview');
      return;
    }
    setActiveTab('chat');
    handleSendMessage(`Je veux commencer l'activité : ${activity.title}`);
  };

  const canAccessCleo = hasAccess(FEATURES.AI_COACH);

  if (subLoading || !userProfile) {
    return <div className="h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900"><Loader2 className="animate-spin" /></div>;
  }

  if (!canAccessCleo) {
    return (
      <div className="h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
        <CleoUpgradePrompt />
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] bg-slate-50 dark:bg-slate-900 overflow-hidden font-sans">
      <Helmet><title>Cléo - Intelligence Carrière - CléAvenir</title></Helmet>

      <CleoSidebar
        userId={userProfile?.id}
        activeSessionId={activeSessionId}
        onSelectSession={handleSelectSession}
        onNewSession={() => openConversation(null)}
        refreshKey={sessionsVersion}
        mobileOpen={mobileSidebarOpen}
        onMobileOpenChange={setMobileSidebarOpen}
        onSessionDeleted={(deletedId) => {
          // If the deleted session was active, clear the chat
          if (deletedId === activeSessionId) openConversation(null);
        }}
      />

      <main className="flex-1 flex flex-col h-full relative min-w-0">
           <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-4 pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Ouvrir le menu et les discussions"
                className="md:hidden shrink-0 -ml-2 mb-1 h-11 w-11 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <Menu size={22} />
              </button>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 min-w-0">
                 <TabsList className="bg-transparent p-0 gap-6">
                    <TabsTrigger value="chat" className="data-[state=active]:border-b-2 data-[state=active]:border-violet-600 rounded-none px-2 pb-3">Discussion & Analyse</TabsTrigger>
                    <TabsTrigger value="activities" className="data-[state=active]:border-b-2 data-[state=active]:border-violet-600 rounded-none px-2 pb-3">Plan d'Action</TabsTrigger>
                 </TabsList>
              </Tabs>
           </div>

        <div className="flex-1 flex overflow-hidden relative">
          <div className={`flex-1 flex flex-col min-w-0 bg-white dark:bg-slate-900 bg-slate-50 dark:bg-slate-950 overflow-hidden transition-all duration-300`}>
            
            <Suspense fallback={<LoadingFallback />}>
              {showProfileBuilder ? (
                <CleoProfileBuilder onComplete={() => setShowProfileBuilder(false)} userProfile={userProfile} onUpdate={refreshProfile} />
              ) : activeTab === 'activities' ? (
                <CleoActivitySystem onStartActivity={handleStartActivity} />
              ) : (
                <div className="flex-1 flex flex-col h-full m-2 mt-0 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                  <ChatInterface 
                    messages={messages}
                    isLoading={isLoading}
                    isHistoryLoading={isHistoryLoading}
                    onSendMessage={handleSendMessage}
                    onInteraction={handleInteraction}
                    inputValue={inputValue}
                    setInputValue={setInputValue}
                    userProfile={userProfile}
                    toggleContextPanel={() => setContextPanelOpen(!contextPanelOpen)}
                    isContextPanelOpen={contextPanelOpen}
                    cleoState={cleoState}
                  />
                </div>
              )}
            </Suspense>
          </div>

          {contextPanelOpen && activeTab === 'chat' && (
            <div className="w-80 hidden 2xl:block border-l border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 z-10">
              <ContextPanel userProfile={userProfile} isOpen={contextPanelOpen} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CleoPage;
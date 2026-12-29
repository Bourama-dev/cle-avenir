import { supabase } from '@/lib/customSupabaseClient';
import { consentManager } from '@/services/consentManager';

// Sending an error can itself fail and raise a new error (browser extensions that wrap
// fetch do this). Without these limits, a database outage turns into an endless loop.
const MAX_ERRORS_PER_MINUTE = 5;
const PAUSE_AFTER_FAILURE_MS = 5 * 60 * 1000;

export const MonitoringService = {
  isInitialized: false,

  init() {
    if (this.isInitialized) return;
    this.isInitialized = true;
    
    // Global error handler for uncaught exceptions
    if (typeof window !== 'undefined') {
      window.addEventListener('error', (event) => {
        this.logError(event.error || new Error(event.message), {
          type: 'uncaught_exception',
          filename: event.filename,
          lineno: event.lineno
        });
      });

      // Global handler for unhandled promise rejections
      window.addEventListener('unhandledrejection', (event) => {
        this.logError(event.reason || new Error('Unhandled Rejection'), {
          type: 'unhandled_rejection'
        });
      });
    }
  },

  _errorTimes: [],
  _errorsPausedUntil: 0,

  _canSendError() {
    const now = Date.now();
    if (now < this._errorsPausedUntil) return false;
    this._errorTimes = this._errorTimes.filter((time) => now - time < 60000);
    if (this._errorTimes.length >= MAX_ERRORS_PER_MINUTE) return false;
    this._errorTimes.push(now);
    return true;
  },

  async logError(error, context = {}) {
    if (!error || !this._canSendError()) return;

    const errorLog = {
      message: error.message || 'Unknown error',
      stack: error.stack,
      component_stack: context.componentStack,
      url: window.location.href,
      user_agent: navigator.userAgent,
      severity: context.severity || 'error',
      resolved: false,
      user_id: context.userId || null 
    };

    // Log to console in dev
    if (import.meta.env.DEV) {
      console.error('[MonitoringService]', errorLog);
    }

    try {
      const { error: dbError } = await supabase
        .from('error_logs')
        .insert([errorLog]);

      if (dbError) {
        this._errorsPausedUntil = Date.now() + PAUSE_AFTER_FAILURE_MS;
        if (import.meta.env.DEV) console.warn('Failed to log error to Supabase:', dbError);
      }
    } catch (e) {
      this._errorsPausedUntil = Date.now() + PAUSE_AFTER_FAILURE_MS;
      console.warn('Failed to log error (exception):', e);
    }
  },

  /** Mesure d'usage (pages visitées) : rien n'est enregistré sans accord à la mesure d'audience. */
  async logEvent(eventType, metadata = {}) {
    if (!consentManager.hasAnalyticsConsent()) return;
    try {
      // Use RPC if available, otherwise fallback to direct insert if table exists
      const { error } = await supabase.rpc('log_event', {
        p_event_type: eventType,
        p_metadata: metadata,
        p_actor_user_id: metadata.userId || null, 
        p_school_id: metadata.schoolId || null
      });

      if (error) {
        if (import.meta.env.DEV) console.warn('RPC log_event failed, trying direct insert', error);
        
        await supabase
          .from('user_events') 
          .insert([{
            event_type: eventType,
            event_data: metadata,
            url: window.location.href,
            created_at: new Date().toISOString()
          }]);
      }
    } catch (e) {
      console.warn('Error logging event:', e);
    }
  },

  // Metrics are queued and sent in one insert so they never compete with page data requests.
  _perfQueue: [],
  _perfTimer: null,

  async _flushPerformanceMetrics() {
    const batch = this._perfQueue.splice(0, this._perfQueue.length);
    clearTimeout(this._perfTimer);
    this._perfTimer = null;
    // L'accord a pu être retiré depuis la mise en file
    if (batch.length === 0 || !consentManager.hasAnalyticsConsent()) return;
    try {
      const { error } = await supabase.from('performance_metrics').insert(batch);
      if (error && import.meta.env.DEV) console.warn('Failed to log performance metrics:', error);
    } catch (e) {
      console.warn('Exception logging performance metrics:', e);
    }
  },

  /** Contient l'adresse de la page : même accord que les pages visitées. */
  async logPerformanceMetric(name, value, rating) {
    if (!consentManager.hasAnalyticsConsent()) return;
    if (this._perfQueue.length >= 50) return;
    this._perfQueue.push({
      metric_name: name,
      value,
      rating,
      url: window.location.href,
      user_agent: navigator.userAgent
    });
    if (!this._perfTimer) {
      this._perfTimer = setTimeout(() => this._flushPerformanceMetrics(), 10000);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'hidden') this._flushPerformanceMetrics();
        }, { once: true });
      }
    }
  }
};
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHelmet from '@/components/SEO/PageHelmet';
import { Shield, Lock, Eye, Database, UserCheck, Trash2, Mail, MessageCircle, Share2, ChevronRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { PRIVACY_VERSION } from '@/lib/termsAcceptance';
import { useLegalDocument } from '@/hooks/useLegalDocument';
import DynamicLegalContent from '@/components/legal/DynamicLegalContent';
import { AnimatedSection, AnimatedItem } from '@/components/ui/AnimatedSection';

const sections = [
  { id: 'collecte', icon: Database, label: 'Donnees collectees' },
  { id: 'utilisation', icon: Eye, label: 'Utilisation' },
  { id: 'cleo', icon: MessageCircle, label: 'Cléo (IA)' },
  { id: 'destinataires', icon: Share2, label: 'Destinataires' },
  { id: 'protection', icon: Lock, label: 'Protection' },
  { id: 'droits', icon: UserCheck, label: 'Vos droits' },
  { id: 'suppression', icon: Trash2, label: 'Suppression' },
  { id: 'contact', icon: Mail, label: 'Contact vie privée' },
];

const cleoItems = [
  { title: 'Une intelligence artificielle', desc: "Cléo est une IA. Elle peut se tromper et ne remplace ni un conseiller d'orientation ni un professionnel de santé. Évitez de lui confier des informations sensibles (santé, religion, opinions, vie intime)." },
  { title: 'Ce qui est transmis pour répondre', desc: "Pour rédiger ses réponses, nous transmettons à OpenAI, prestataire situé aux États-Unis, donc hors de l'Union européenne : votre message, les derniers messages de la discussion et des éléments de votre profil (objectif, résultats du test, compétences, niveau d'études, métiers recommandés). Le simulateur d'entretien lui transmet le poste ou l'offre visée et vos réponses." },
  { title: 'Ce qui est masqué avant l\'envoi', desc: "Votre prénom et votre nom de compte, les adresses e-mail, numéros de téléphone, liens et adresses postales que nos outils reconnaissent dans vos textes sont remplacés par des repères. Ce masquage est automatique et peut laisser passer une information, par exemple le nom d'un proche ou de votre établissement : évitez de les écrire." },
  { title: 'Si vous écrivez que vous allez très mal', desc: "Quand nos outils reconnaissent un message de détresse, il n'est pas transmis à OpenAI : Cléo affiche directement les numéros d'aide. Cette reconnaissance est automatique et peut laisser passer un message. Votre message reste enregistré dans vos discussions, que vous pouvez supprimer." },
  { title: "L'âge minimum", desc: "Cléo et les autres outils d'IA demandent un compte et une date de naissance. Avant 15 ans, ils ne s'ouvrent qu'avec l'accord d'un parent : sans date de naissance ou sans cet accord, rien n'est transmis au prestataire d'IA." },
  { title: 'Ce que fait OpenAI de ces données', desc: "Selon les conditions de son interface pour les entreprises, OpenAI n'utilise pas ces données pour entraîner ses modèles et peut les conserver jusqu'à 30 jours pour détecter les abus, ou plus longtemps si la loi l'y oblige." },
  { title: 'Vos discussions et la mémoire de Cléo', desc: "Vos discussions sont enregistrées dans votre compte. Pour ne pas vous reposer les mêmes questions, Cléo relit des extraits de vos discussions précédentes, qui sont alors eux aussi transmis à OpenAI. Vous pouvez couper cette mémoire dans les préférences de Cléo (réglage propre à chaque appareil). Une discussion que vous supprimez sort aussi de sa mémoire." },
  { title: 'Lecture à voix haute', desc: "Elle est désactivée par défaut. Si vous l'activez, le texte des réponses de Cléo peut être transmis à ElevenLabs, prestataire de synthèse vocale, ou lu par la voix de votre navigateur." },
];

const recipients = [
  { name: 'Supabase', purpose: 'Base de données, connexion au compte et fichiers (serveurs à Francfort, Allemagne).', data: "Toutes les données de votre compte : profil, résultats de tests, discussions, CV." },
  { name: 'Vercel', purpose: "Hébergement du site et, avec votre accord, mesure d'audience (Vercel Analytics et Speed Insights).", data: 'Adresse IP et données techniques de connexion ; pages visitées si vous avez accepté les cookies.' },
  { name: 'OpenAI', purpose: "Réponses de Cléo, simulateur d'entretien et analyses par IA.", data: 'Voir la section « Cléo, notre assistante IA ».' },
  { name: 'ElevenLabs', purpose: 'Lecture à voix haute, uniquement si vous la lancez.', data: 'Le texte à lire, sans votre prénom ni vos coordonnées reconnues, qui peut reprendre des éléments de votre échange.' },
  { name: 'Hugging Face', purpose: 'Outils de rédaction de CV et de rapprochement avec des métiers. Aucune page du site ne les utilise à ce jour.', data: 'Le texte soumis, après masquage de votre nom et des coordonnées reconnues.' },
  { name: 'Stripe', purpose: 'Paiement des abonnements.', data: "Adresse e-mail, identifiant de compte et formule choisie. Vos données de carte sont saisies directement chez Stripe : nous ne les voyons pas." },
  { name: 'Resend', purpose: "Envoi des e-mails du service, dont la demande d'accord parental.", data: "Adresse e-mail du destinataire et contenu du message (prénom, adresse e-mail du parent le cas échéant)." },
  { name: 'Slack', purpose: "Information de l'équipe lors d'une nouvelle inscription.", data: 'Le nombre total de comptes, sans aucune donnée personnelle.' },
  { name: 'n8n, hébergé chez Hostinger', purpose: "Automatisation interne déclenchée à l'inscription.", data: "Un simple signal, sans aucune donnée personnelle." },
  { name: 'Sentry', purpose: "Détection des erreurs techniques et, avec votre accord, enregistrement de la navigation (textes et images masqués).", data: "Adresse IP, navigateur, page concernée et description de l'erreur." },
  { name: 'Google Tag Manager', purpose: "Mesure d'audience, uniquement avec votre accord.", data: 'Adresse IP, cookies et pages visitées.' },
  { name: 'Metricool', purpose: "Mesure d'audience, uniquement avec votre accord.", data: 'Adresse IP et pages visitées.' },
  { name: 'Google (connexion) et YouTube', purpose: 'Connexion avec un compte Google, si vous la choisissez, et lecture des vidéos de présentation.', data: "Nom, adresse e-mail et photo du compte Google ; adresse IP lors de la lecture d'une vidéo." },
  { name: "Services publics d'adresses et OpenStreetMap", purpose: 'Recherche de villes et de distances.', data: 'La ville ou le code postal recherché et votre adresse IP.' },
  { name: 'Votre établissement scolaire', purpose: "Suivi de votre orientation, uniquement si vous vous y rattachez avec un code d'invitation.", data: "Nom, adresse e-mail, niveau d'études et résultats de vos tests. Vous pouvez vous détacher à tout moment." },
];

const deletionItems = [
  { title: 'Une suppression immédiate et définitive', desc: "Depuis « Mon compte », choisissez de supprimer votre compte, puis tapez SUPPRIMER pour confirmer. L'effacement est immédiat et ne peut pas être annulé. Aucun e-mail de confirmation n'est envoyé. Pensez à télécharger vos données avant. Si vous ne pouvez pas vous connecter, écrivez à confidentialite@axyagroup.fr." },
  { title: 'Ce qui est effacé', desc: "Votre compte, votre profil, vos discussions avec Cléo, vos résultats de tests, les fichiers que vous avez déposés (CV) et les autres lignes de notre base liées à votre compte : favoris, historique, mesures d'usage, demandes. Les messages envoyés avec la même adresse e-mail sont aussi effacés si cette adresse a été confirmée." },
  { title: 'Ce que nous conservons', desc: 'Trois éléments restent dans notre base après la suppression :', list: [
    { name: 'La preuve de la suppression', text: "une trace qui contient seulement l'identifiant technique du compte et la date." },
    { name: 'Les paiements encaissés', text: "gardés 10 ans, détachés de votre compte, comme l'impose l'article L123-22 du code de commerce." },
    { name: 'Le journal de connexion', text: "tenu par Supabase, notre prestataire d'hébergement. Il garde l'adresse e-mail des comptes, y compris après leur suppression, pendant la durée de conservation de ce prestataire. Aucun effacement automatique n'est programmé à ce jour." },
  ] },
  { title: 'Les copies chez nos prestataires', desc: "La suppression efface la base et les fichiers de CléAvenir. Elle n'efface pas les copies déjà transmises à nos prestataires, qui suivent leurs propres délais :", list: [
    { name: 'OpenAI', text: "journaux conservés jusqu'à 30 jours, ou plus longtemps si la loi l'y oblige." },
    { name: 'ElevenLabs', text: "textes lus à voix haute, si vous avez utilisé cette fonction, conservés selon les règles de ce prestataire." },
    { name: 'Stripe', text: "fiche client et factures conservées. Supprimer votre compte n'arrête pas un abonnement en cours : demandez sa résiliation avant." },
    { name: 'Resend', text: "journaux des e-mails envoyés." },
    { name: 'Sentry', text: "journaux d'erreurs techniques." },
  ] },
];

const PrivacyPage = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('collecte');
  const [scrolled, setScrolled] = useState(false);
  const { content: dbContent, loading: dbLoading } = useLegalDocument('confidentialite');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <DynamicLegalContent dbContent={dbContent} loading={dbLoading}>
    <PageHelmet
      title="Politique de Confidentialité - CléAvenir"
      description="Découvrez comment CléAvenir collecte, utilise et protège vos données personnelles, conformément au RGPD."
      keywords="politique confidentialité, RGPD, données personnelles, vie privée, CléAvenir"
      breadcrumbs={[{ name: 'Accueil', url: '/' }, { name: 'Confidentialité', url: '/privacy' }]}
    />
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-violet-950/50 to-[#0a0a0f] pt-24 pb-20 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/30 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute top-10 right-1/3 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl" />
        <AnimatedSection className="relative max-w-4xl mx-auto text-center">
          <AnimatedItem>
            <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Retour
            </button>
          </AnimatedItem>
          <AnimatedItem>
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-2 text-violet-300 text-sm font-medium mb-6">
              <Shield className="w-4 h-4" /> Mise à jour : 30 décembre 2026
            </div>
          </AnimatedItem>
          <AnimatedItem>
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white via-violet-200 to-indigo-300 bg-clip-text text-transparent leading-tight">
              Politique de<br />Confidentialite
            </h1>
          </AnimatedItem>
          <AnimatedItem>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Quelles données CléAvenir utilise, pourquoi, qui les reçoit et comment exercer les droits que vous donne le RGPD.
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              {[{value:'Allemagne',label:'Base de données'},{value:'1 mois',label:'Délai de réponse maximal'},{value:'Immédiate',label:'Suppression du compte'}].map(s => (
                <div key={s.value} className="text-center">
                  <div className="text-2xl font-black text-violet-300">{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>

      {/* Nav sticky */}
      <div className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/5' : ''}`}>
        <div className="max-w-5xl mx-auto px-6 py-3">
          <div className="flex gap-2 overflow-x-auto">
            {sections.map(({ id, icon: Icon, label }) => (
              <button key={id} onClick={() => scrollToSection(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeSection === id ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Icon className="w-3.5 h-3.5" />{label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16 space-y-24">

        <AnimatedSection>
          <section id="collecte" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={Database} title="Donnees que nous collectons" gradient="from-violet-500 to-indigo-500" number="01" />
            </AnimatedItem>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {[
                {cat:'Identite', items:['Prenom, nom','Email','Date de naissance','Telephone']},
                {cat:'Profil', items:['Niveau etudes','Statut professionnel','Region/ville','Centres interet']},
                {cat:'Usage', items:['Resultats tests','Historique sessions','Pages visitees','Interactions Cleo']},
                {cat:'Technique', items:['Adresse IP','Type navigateur','OS','Cookies session']},
              ].map(g => (
                <AnimatedItem key={g.cat}>
                  <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-violet-500/30 transition-all">
                    <h3 className="font-semibold text-violet-300 text-sm mb-3 uppercase tracking-wider">{g.cat}</h3>
                    <ul className="space-y-2">{g.items.map((item,i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-400 text-sm">
                        <div className="w-1 h-1 rounded-full bg-violet-500 flex-shrink-0" />{item}
                      </li>
                    ))}</ul>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="utilisation" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={Eye} title="Comment nous utilisons vos donnees" gradient="from-indigo-500 to-blue-500" number="02" />
            </AnimatedItem>
            <div className="mt-8 space-y-4">
              {[
                {title:"Personnalisation orientation", desc:"Vos donnees alimentent notre algorithme IA pour proposer des metiers, formations et offres adaptees a votre profil."},
                {title:"Mesure d'usage et amélioration du site", desc:"Avec votre accord seulement, nous enregistrons dans notre propre base les pages visitées et leur temps de chargement. Sans accord particulier, nous y enregistrons les erreurs techniques, vos connexions et les tests terminés, qui servent à faire fonctionner et à sécuriser le service. Si vous êtes connecté, les pages visitées, vos connexions, les tests terminés et certaines erreurs sont liés à votre compte : ces données ne sont donc pas anonymes."},
                {title:"Mesure d'audience par des outils tiers", desc:"Vercel Analytics, Speed Insights, Google Tag Manager et Metricool ne se chargent que si vous acceptez la catégorie « Analytique & Performance » du bandeau. Le même choix s'applique à notre mesure interne des pages visitées. Il est valable 6 mois et vous pouvez le modifier à tout moment depuis le lien « Gestion des Cookies » en bas du site."},
                {title:"Statistiques", desc:"Les statistiques présentées en public et les graphiques présentés aux établissements sont agrégés : ils regroupent plusieurs personnes. L'établissement auquel vous vous rattachez voit en plus vos propres résultats, comme indiqué dans la section « Qui reçoit vos données »."},
                {title:"Communication", desc:"Avec votre consentement, nous envoyons newsletters, alertes et conseils personnalises adaptes a votre parcours."},
                {title:"Securite et conformite", desc:"Certaines donnees sont conservees pour prevenir la fraude, securiser les comptes et repondre aux obligations legales."},
              ].map((item,i) => (
                <AnimatedItem key={i}>
                  <div className="flex gap-5 p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-indigo-500/30 transition-all group">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/20 transition-colors mt-0.5">
                      <CheckCircle className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="cleo" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={MessageCircle} title="Cléo, notre assistante IA" gradient="from-blue-500 to-violet-500" number="03" />
            </AnimatedItem>
            <div className="mt-8 space-y-4">
              {cleoItems.map((item) => (
                <AnimatedItem key={item.title}>
                  <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="destinataires" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={Share2} title="Qui reçoit vos données" gradient="from-violet-500 to-blue-500" number="04" />
            </AnimatedItem>
            <p className="mt-8 text-sm text-slate-400 leading-relaxed">
              Nous ne vendons pas vos données. Voici les destinataires auxquels le site en transmet, et dans quel but.
              Plusieurs, dont OpenAI, sont situés aux États-Unis : des données peuvent donc être traitées hors de l'Union européenne.
            </p>
            <div className="mt-6 grid md:grid-cols-2 gap-4">
              {recipients.map((recipient) => (
                <AnimatedItem key={recipient.name}>
                  <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl h-full">
                    <h3 className="font-semibold text-white mb-1">{recipient.name}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{recipient.purpose}</p>
                    <p className="text-sm text-slate-400 leading-relaxed mt-2"><span className="text-violet-300">Données transmises : </span>{recipient.data}</p>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="protection" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={Lock} title="Protection et securite" gradient="from-blue-500 to-cyan-500" number="05" />
            </AnimatedItem>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {[
                {icon:'🔒',title:'Chiffrement',desc:'Vos données sont chiffrées pendant leur transmission entre votre navigateur et nos hébergeurs, Supabase et Vercel, puis sur les disques où ils les stockent.'},
                {icon:'🇪🇺',title:'Hebergement EU',desc:'Donnees en Europe sur serveurs Supabase Frankfurt'},
                {icon:'🔑',title:'Auth PKCE',desc:'OAuth 2.0 securise avec rotation automatique des tokens'},
                {icon:'⏱️',title:'Conservation',desc:'Vos données sont conservées tant que votre compte existe. Vous pouvez le supprimer à tout moment depuis « Mon compte ». La section « Suppression de vos données » indique ce qui reste ensuite.'},
              ].map((item,i) => (
                <AnimatedItem key={i}>
                  <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-cyan-500/30 transition-all">
                    <div className="text-2xl mb-3">{item.icon}</div>
                    <h3 className="font-semibold text-white text-sm mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="droits" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={UserCheck} title="Vos droits RGPD" gradient="from-cyan-500 to-teal-500" number="06" />
            </AnimatedItem>
            <div className="mt-8 space-y-3">
              {[
                {droit:"Droit d acces",art:"Art. 15",desc:"Obtenir une copie de toutes vos donnees personnelles."},
                {droit:"Droit de rectification",art:"Art. 16",desc:"Corriger vos donnees inexactes ou incompletes."},
                {droit:"Droit a l effacement",art:"Art. 17",desc:"Demander la suppression de vos donnees."},
                {droit:"Droit a la portabilite",art:"Art. 20",desc:"Recevoir vos donnees dans un format lisible par machine."},
                {droit:"Droit d opposition",art:"Art. 21",desc:"Vous opposer au traitement a des fins marketing."},
                {droit:"Droit a la limitation",art:"Art. 18",desc:"Demander la suspension du traitement de vos donnees."},
              ].map((item,i) => (
                <AnimatedItem key={i}>
                  <div className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:border-teal-500/30 transition-all group">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2 py-1 rounded-lg">{item.art}</span>
                      <div>
                        <p className="font-medium text-white text-sm">{item.droit}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-teal-400 transition-colors" />
                  </div>
                </AnimatedItem>
              ))}
            </div>
            <AnimatedItem>
              <div className="flex gap-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl mt-6">
                <span className="text-amber-400 flex-shrink-0">ℹ️</span>
                <p className="text-sm text-amber-200/80">Pour exercer vos droits : connectez-vous et ouvrez la page <Link to="/user/rgpd" className="underline">Confidentialité & Données</Link>, ou écrivez à confidentialite@axyagroup.fr. Nous répondons dans un délai maximal d'un mois.</p>
              </div>
            </AnimatedItem>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="suppression" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={Trash2} title="Suppression de vos donnees" gradient="from-teal-500 to-emerald-500" number="07" />
            </AnimatedItem>
            <div className="mt-8 space-y-4">
              {deletionItems.map((item) => (
                <AnimatedItem key={item.title}>
                  <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                    {item.list && (
                      <ul className="mt-3 space-y-2">
                        {item.list.map(({ name, text }) => (
                          <li key={name} className="text-sm text-slate-400 leading-relaxed">
                            <span className="text-emerald-300">{name} : </span>{text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection>
          <section id="contact" className="scroll-mt-20">
            <AnimatedItem>
              <SectionHeader icon={Mail} title="Contact vie privée" gradient="from-emerald-500 to-violet-500" number="08" />
            </AnimatedItem>
            <AnimatedItem>
              <div className="mt-8 p-8 bg-gradient-to-br from-violet-900/20 to-indigo-900/20 border border-violet-500/20 rounded-3xl">
                <h3 className="font-bold text-lg text-white mb-2">Une question sur vos données ?</h3>
                <p className="text-slate-400 text-sm mb-6">Écrivez-nous pour toute question ou demande sur vos données personnelles. Si notre réponse ne vous convient pas, vous pouvez saisir la CNIL.</p>
                <div className="space-y-3 mb-6">
                  {[{label:'Email',value:'confidentialite@axyagroup.fr'},{label:'Adresse',value:'CleAvenir — 30 rue du Faubourg Saint-Vincent, 45000 Orleans, France'},{label:'Délai de réponse',value:'Un mois maximum'}].map(c => (
                    <div key={c.label}>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">{c.label}</span>
                      <p className="text-sm text-white font-medium">{c.value}</p>
                    </div>
                  ))}
                </div>
                <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors">
                  Contacter la CNIL <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </AnimatedItem>
          </section>
        </AnimatedSection>

      </div>
      <div className="border-t border-white/5 py-8 px-6 text-center">
        <p className="text-slate-600 text-sm">Politique de confidentialite CleAvenir — v{PRIVACY_VERSION} — 30 décembre 2026 — RGPD (UE) 2016/679</p>
      </div>
    </div>
    </DynamicLegalContent>
  );
};

const SectionHeader = ({ icon: Icon, title, gradient, number }) => (
  <div className="flex items-center gap-4">
    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <p className="text-xs font-mono text-slate-600 mb-0.5">{number}</p>
      <h2 className="text-2xl font-bold text-white">{title}</h2>
    </div>
  </div>
);

export default PrivacyPage;

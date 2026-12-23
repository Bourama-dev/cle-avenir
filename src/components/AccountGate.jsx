import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Cake, FileText, Loader2, Shield } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { ParentalConsentService } from '@/services/parentalConsentService';
import { currentLegalVersions, recordTermsAcceptance } from '@/lib/termsAcceptance';
import { birthDateError, CONSENT_AGE } from '@/lib/age';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BirthDateStep = () => {
  const { user, refreshProfile } = useAuth();
  const [date, setDate] = useState('');
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const invalid = birthDateError(date);
    if (invalid) { setError(invalid); return; }
    setSaving(true);
    const { error: saveError } = await supabase.from('profiles').update({ date_of_birth: date }).eq('id', user.id);
    if (saveError) {
      console.error('[AccountGate]', saveError);
      setError("Votre date de naissance n'a pas pu être enregistrée. Réessayez.");
    } else {
      await refreshProfile();
    }
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Cake className="w-12 h-12 text-indigo-600 mx-auto" />
      <h1 className="text-2xl font-bold text-slate-900 text-center">Votre date de naissance</h1>
      <p className="text-slate-600 text-center">
        La loi demande l'accord d'un parent avant {CONSENT_AGE} ans. Nous devons donc connaître votre âge.
      </p>
      <div className="space-y-2">
        <Label htmlFor="gate-birthdate">Date de naissance</Label>
        <Input id="gate-birthdate" type="date" value={date} onChange={(e) => { setDate(e.target.value); setError(null); }} />
        <p className="text-xs text-slate-500">Vérifiez-la bien : vous ne pourrez plus la modifier vous-même.</p>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      </div>
      <Button type="submit" className="w-full" disabled={!date || saving}>
        {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}Continuer
      </Button>
    </form>
  );
};

const ConsentStep = ({ status }) => {
  const { refreshProfile } = useAuth();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(null);
  const [message, setMessage] = useState(null);

  if (status === 'rejected') {
    return (
      <div className="space-y-4 text-center">
        <Shield className="w-12 h-12 text-red-500 mx-auto" />
        <h1 className="text-2xl font-bold text-slate-900">Accord refusé</h1>
        <p className="text-slate-600">
          Votre parent n'a pas donné son accord, ou l'a retiré. Vous ne pouvez pas utiliser ce compte avant vos {CONSENT_AGE} ans.
        </p>
        <p className="text-sm text-slate-500">
          C'est une erreur ? Votre parent peut nous écrire à{' '}
          <a href="mailto:contact@cleavenir.com" className="text-indigo-600">contact@cleavenir.com</a>.
        </p>
      </div>
    );
  }

  const pending = status === 'pending';

  const handleSend = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) { setMessage({ error: true, text: "Format d'email invalide" }); return; }
    setBusy('send');
    setMessage(null);
    try {
      await ParentalConsentService.send(email.trim());
      setMessage({ text: `Email envoyé à ${email.trim()}.` });
      setEmail('');
      await refreshProfile();
    } catch (err) {
      setMessage({ error: true, text: err.message });
    } finally {
      setBusy(null);
    }
  };

  const handleCheck = async () => {
    setBusy('check');
    setMessage(null);
    await refreshProfile();
    // Si l'accord est arrivé, cet écran disparaît de lui-même.
    setMessage({ text: "Nous n'avons pas encore reçu la réponse de votre parent." });
    setBusy(null);
  };

  return (
    <div className="space-y-5">
      <Shield className="w-12 h-12 text-amber-500 mx-auto" />
      <h1 className="text-2xl font-bold text-slate-900 text-center">
        {pending ? 'En attente de votre parent' : "Accord d'un parent nécessaire"}
      </h1>
      <p className="text-slate-600 text-center">
        {pending
          ? 'Un email a été envoyé à votre parent. Votre compte s\'ouvrira dès son accord. Le lien est valable 7 jours.'
          : `Vous avez moins de ${CONSENT_AGE} ans : un parent ou tuteur légal doit donner son accord avant que vous utilisiez votre compte.`}
      </p>
      {pending && (
        <Button className="w-full" onClick={handleCheck} disabled={busy !== null}>
          {busy === 'check' && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}Mon parent a répondu
        </Button>
      )}
      <form onSubmit={handleSend} className="space-y-2">
        <Label htmlFor="gate-parent-email">
          {pending ? 'Pas reçu ? Renvoyer à cette adresse' : 'Email du parent ou tuteur légal'}
        </Label>
        <Input id="gate-parent-email" type="email" value={email} placeholder="parent@exemple.com"
          onChange={(e) => { setEmail(e.target.value); setMessage(null); }} />
        <Button type="submit" variant={pending ? 'outline' : 'default'} className="w-full" disabled={!email.trim() || busy !== null}>
          {busy === 'send' && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}{pending ? 'Renvoyer la demande' : 'Envoyer la demande'}
        </Button>
      </form>
      {message && (
        <p role="status" className={`text-sm text-center ${message.error ? 'text-red-600' : 'text-slate-600'}`}>{message.text}</p>
      )}
    </div>
  );
};

const TermsStep = () => {
  const { user, refreshProfile } = useAuth();
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const { error: saveError } = await recordTermsAcceptance(user.id, await currentLegalVersions(), 'existing_account');
    if (saveError) {
      console.error('[AccountGate]', saveError);
      setError("Votre accord n'a pas pu être enregistré. Réessayez.");
    } else {
      await refreshProfile();
    }
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <FileText className="w-12 h-12 text-indigo-600 mx-auto" />
      <h1 className="text-2xl font-bold text-slate-900 text-center">Nos conditions d'utilisation</h1>
      <p className="text-slate-600 text-center">
        Pour continuer à utiliser votre compte, lisez et acceptez nos conditions. Nous ne vous le demanderons qu'une fois.
      </p>
      <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-700 cursor-pointer">
        <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-indigo-600" />
        <span>
          J'accepte les{' '}
          <Link to="/terms" target="_blank" className="font-medium text-indigo-600 underline">conditions générales d'utilisation</Link>
          {' '}et la{' '}
          <Link to="/privacy" target="_blank" className="font-medium text-indigo-600 underline">politique de confidentialité</Link>.
        </span>
      </label>
      {error && <p role="alert" className="text-sm text-red-600 text-center">{error}</p>}
      <Button type="submit" className="w-full" disabled={!accepted || saving}>
        {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}Continuer
      </Button>
    </form>
  );
};

/** Écran affiché à la place des pages du compte tant que l'âge, l'accord parental ou celui aux conditions manque. */
const AccountGate = ({ step }) => {
  const { userProfile, signOut } = useAuth();
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 pb-28 md:pb-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 max-w-md w-full">
        {step === 'birthdate' && <BirthDateStep />}
        {step === 'consent' && <ConsentStep status={userProfile?.parental_consent_status} />}
        {step === 'terms' && <TermsStep />}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap justify-between gap-3 text-sm">
          <Link to="/user/rgpd" className="text-slate-500 hover:underline">Mes données et suppression du compte</Link>
          <button type="button" onClick={signOut} className="text-slate-500 hover:underline">Se déconnecter</button>
        </div>
      </div>
    </div>
  );
};

export default AccountGate;

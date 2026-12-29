import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ParentalConsentService } from '@/services/parentalConsentService';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, Shield } from 'lucide-react';

const ParentalConsentPage = () => {
  const { token } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [decision, setDecision] = useState(null); // 'approved' | 'rejected'
  const [error, setError] = useState(null);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const data = await ParentalConsentService.get(token);
        if (!data) { setError('Ce lien est incorrect.'); return; }
        setRequest(data);
        showStatus(data.status);
      } catch (err) {
        console.error('[ParentalConsentPage]', err);
        setError('La demande ne peut pas être affichée pour le moment. Réessayez dans quelques minutes.');
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [token]);

  const showStatus = (status) => {
    if (status === 'expired') setError('Ce lien a expiré ou a été remplacé. Demandez à votre enfant de renvoyer la demande depuis son compte.');
    else if (status !== 'pending') setDecision(status);
  };

  const handleDecision = async (choice) => {
    setProcessing(true);
    setSaveError(false);
    try {
      showStatus(await ParentalConsentService.decide(token, choice));
    } catch (err) {
      console.error('[ParentalConsentPage]', err);
      setSaveError(true);
    } finally {
      setProcessing(false);
    }
  };

  const saveErrorMessage = saveError && (
    <p role="alert" className="text-sm text-center text-red-600">Votre réponse n'a pas été enregistrée. Réessayez.</p>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center space-y-4">
          <XCircle className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Demande indisponible</h2>
          <p className="text-slate-600">{error}</p>
          <p className="text-sm text-slate-400">
            Pour toute aide : <a href="mailto:confidentialite@axyagroup.fr" className="text-indigo-600">confidentialite@axyagroup.fr</a>
          </p>
        </div>
      </div>
    );
  }

  const childName = request?.first_name || 'votre enfant';

  if (decision === 'approved') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center space-y-4">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
          <h2 className="text-2xl font-bold text-slate-900">Autorisation accordée</h2>
          <p className="text-slate-600 leading-relaxed">
            Vous avez approuvé la création du compte de <strong>{childName}</strong>.
            Son compte est maintenant ouvert.
          </p>
          <Button variant="outline" onClick={() => handleDecision('rejected')} disabled={processing} className="text-red-600 border-red-200">
            {processing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}Retirer mon autorisation
          </Button>
          {saveErrorMessage}
          <p className="text-xs text-slate-500">Gardez l'email reçu : son lien permet de retirer votre autorisation à tout moment.</p>
          <p className="text-xs text-slate-400">
            Vous pouvez demander la suppression des données à tout moment :{' '}
            <a href="mailto:confidentialite@axyagroup.fr" className="text-indigo-600">confidentialite@axyagroup.fr</a>
          </p>
        </div>
      </div>
    );
  }

  if (decision === 'rejected') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center space-y-4">
          <XCircle className="w-16 h-16 text-red-500 mx-auto" />
          <h2 className="text-2xl font-bold text-slate-900">Autorisation refusée</h2>
          <p className="text-slate-600 leading-relaxed">
            Le compte de <strong>{childName}</strong> est bloqué, conformément à votre décision.
          </p>
          <p className="text-sm text-slate-500">
            Pour faire effacer ses données ou revenir sur votre décision, écrivez-nous à{' '}
            <a href="mailto:contact@cleavenir.com" className="text-indigo-600">contact@cleavenir.com</a>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">

        {/* Header */}
        <div className="bg-indigo-600 px-8 py-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 opacity-80" />
            <span className="text-sm opacity-80">Autorisation parentale — RGPD Art. 8</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Demande d'autorisation</h1>
          <p className="text-indigo-200 text-sm mt-1">CléAvenir — Orientation professionnelle</p>
        </div>

        <div className="p-8 space-y-6">

          {/* Child info */}
          <div className="bg-slate-50 rounded-xl p-4 space-y-1">
            <p className="text-sm text-slate-500">Demandeur</p>
            <p className="font-bold text-slate-900 text-lg">{childName}</p>
            <p className="text-sm text-slate-500">souhaite créer un compte sur CléAvenir</p>
          </div>

          {/* What is CléAvenir */}
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900">Qu'est-ce que CléAvenir ?</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              CléAvenir est une plateforme d'orientation professionnelle qui aide les jeunes
              à découvrir les métiers, formations et opportunités adaptés à leur profil.
              Aucune publicité, aucune revente de données.
            </p>
          </div>

          {/* Data */}
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900">Données traitées</h3>
            <ul className="text-sm text-slate-600 space-y-1.5">
              {[
                'Prénom, nom, date de naissance',
                'Région et ville',
                "Niveau d'études et intérêts",
                "Résultats du test d'orientation",
              ].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 mt-2">
              Ces données ne sont jamais vendues. Vous pouvez demander leur suppression à tout
              moment :{' '}
              <a href="mailto:confidentialite@axyagroup.fr" className="text-indigo-600">confidentialite@axyagroup.fr</a>
            </p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => handleDecision('rejected')}
              disabled={processing}
              className="border-red-200 text-red-600 hover:bg-red-50 h-12"
            >
              {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4 mr-2" />}
              Je refuse
            </Button>
            <Button
              onClick={() => handleDecision('approved')}
              disabled={processing}
              className="bg-green-600 hover:bg-green-700 text-white h-12"
            >
              {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
              J'approuve
            </Button>
          </div>

          {saveErrorMessage}

          <p className="text-xs text-center text-slate-400 leading-relaxed">
            En approuvant, vous confirmez être le parent ou tuteur légal de {childName} et
            consentez au traitement de ses données.{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
              Politique de confidentialité
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ParentalConsentPage;

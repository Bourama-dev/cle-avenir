import React, { useCallback, useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Loader2, Mail } from 'lucide-react';
import {
  PrivacyRequestService, REQUEST_STATUS, REQUEST_TYPES, isOpen, responseDeadline,
} from '@/services/privacyRequestService';

const formatDate = (d) => new Date(d).toLocaleDateString('fr-FR');

/** Demande liée aux droits RGPD, avec le suivi des demandes déjà envoyées. */
const PrivacyRequestForm = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [type, setType] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [requests, setRequests] = useState([]);

  const loadRequests = useCallback(async () => {
    if (!user?.id) return;
    try {
      setRequests(await PrivacyRequestService.listMine(user.id));
    } catch (err) {
      console.error('[PrivacyRequestForm]', err);
    }
  }, [user?.id]);

  useEffect(() => { loadRequests(); }, [loadRequests]);

  const canSend = type && message.trim().length >= 10 && !sending;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSend) return;
    setSending(true);
    try {
      await PrivacyRequestService.create(user, { type, message });
      setType('');
      setMessage('');
      toast({ title: 'Demande envoyée', description: 'Nous vous répondrons par email sous un mois.' });
      await loadRequests();
    } catch (err) {
      console.error('[PrivacyRequestForm]', err);
      toast({
        variant: 'destructive',
        title: 'Envoi impossible',
        description: "Votre demande n'a pas été enregistrée. Réessayez, ou écrivez-nous à contact@cleavenir.com.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Card id="demande" className="p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Mail className="w-5 h-5" /></div>
        <h2 className="text-lg font-bold text-slate-900">Faire une demande sur mes données</h2>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        Pour télécharger vos données ou supprimer votre compte, utilisez les boutons de cette page : c'est immédiat.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="privacy-type">Votre demande</Label>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger id="privacy-type" className="sm:w-80"><SelectValue placeholder="Choisir" /></SelectTrigger>
            <SelectContent>
              {Object.entries(REQUEST_TYPES).map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="privacy-message">Précisions</Label>
          <Textarea
            id="privacy-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={2000}
            placeholder="Quelles données ? Que souhaitez-vous ?"
            className="h-28 resize-none"
          />
        </div>
        <Button type="submit" disabled={!canSend}>
          {sending && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
          Envoyer la demande
        </Button>
      </form>

      {requests.length > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-100">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">Mes demandes</h3>
          <ul className="space-y-2">
            {requests.map((r) => {
              const status = REQUEST_STATUS[r.status] ?? REQUEST_STATUS.new;
              return (
                <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <Badge className={`text-xs ${status.color}`}>{status.label}</Badge>
                  <span className="font-medium text-slate-800">{REQUEST_TYPES[r.type] ?? r.type}</span>
                  <span className="text-slate-500">
                    envoyée le {formatDate(r.created_at)}{isOpen(r) && `, réponse avant le ${formatDate(responseDeadline(r))}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default PrivacyRequestForm;

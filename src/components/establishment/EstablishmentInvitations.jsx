import React, { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Loader2, Plus } from 'lucide-react';

const isUsable = (invitation) => (
  !invitation.revoked_at && new Date(invitation.expires_at) > new Date() && invitation.uses < invitation.max_uses
);

const statusLabel = (invitation) => {
  if (invitation.revoked_at) return 'Désactivé';
  if (new Date(invitation.expires_at) <= new Date()) return 'Expiré';
  if (invitation.uses >= invitation.max_uses) return 'Complet';
  return `Valable jusqu'au ${new Date(invitation.expires_at).toLocaleDateString('fr-FR')}`;
};

/** Secret codes that attach students to the school: limited uses, expiry date, can be disabled. */
const EstablishmentInvitations = ({ establishmentId }) => {
  const { toast } = useToast();
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ label: '', maxUses: 40, days: 30 });

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc('list_establishment_invitations', { p_establishment_id: establishmentId });
    if (error) {
      console.error('Invitations error:', error);
      toast({ variant: 'destructive', title: "Impossible de charger les codes d'invitation" });
    }
    setInvitations(data || []);
    setLoading(false);
  }, [establishmentId, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const copy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      toast({ title: 'Code copié', description: 'Transmettez-le uniquement aux élèves concernés.' });
    } catch {
      toast({ variant: 'destructive', title: 'Copie impossible', description: code });
    }
  };

  const create = async (e) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.rpc('create_establishment_invitation', {
      p_establishment_id: establishmentId,
      p_max_uses: Number(form.maxUses),
      p_valid_days: Number(form.days),
      p_label: form.label || null,
    });
    if (error) {
      console.error('Invitation creation error:', error);
      toast({ variant: 'destructive', title: "Le code n'a pas pu être créé" });
    } else {
      setForm((previous) => ({ ...previous, label: '' }));
      await load();
    }
    setBusy(false);
  };

  const revoke = async (invitation) => {
    if (!window.confirm(`Désactiver le code ${invitation.code} ? Les élèves déjà rattachés le restent.`)) return;
    setBusy(true);
    const { error } = await supabase.rpc('revoke_establishment_invitation', { p_invitation_id: invitation.id });
    if (error) toast({ variant: 'destructive', title: "Le code n'a pas pu être désactivé" });
    else await load();
    setBusy(false);
  };

  return (
    <Card className="border-blue-200 bg-blue-50/60">
      <CardContent className="p-5 space-y-4">
        <div>
          <p className="font-semibold text-slate-900">Codes d'invitation</p>
          <p className="text-sm text-slate-600">
            Vos élèves saisissent ce code à l'inscription ou dans « Mon compte » pour être rattachés à votre
            établissement. Il est secret : ne le publiez pas en ligne.
          </p>
        </div>

        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
        ) : (
          <ul className="space-y-2">
            {invitations.length === 0 && (
              <li className="text-sm text-slate-500">Aucun code pour l'instant. Créez-en un par classe, par exemple.</li>
            )}
            {invitations.map((invitation) => (
              <li
                key={invitation.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-white border border-blue-100 rounded-lg px-4 py-2"
              >
                <span className={`font-mono font-bold tracking-widest ${isUsable(invitation) ? 'text-blue-700' : 'text-slate-400 line-through'}`}>
                  {invitation.code}
                </span>
                <span className="text-sm text-slate-600 flex-1 min-w-[12rem]">
                  {[invitation.label, `${invitation.uses} / ${invitation.max_uses} élèves`, statusLabel(invitation)].filter(Boolean).join(' · ')}
                </span>
                {isUsable(invitation) && (
                  <span className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => copy(invitation.code)} aria-label={`Copier le code ${invitation.code}`}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" disabled={busy} onClick={() => revoke(invitation)}>Désactiver</Button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={create} className="flex flex-wrap items-end gap-3">
          <div>
            <Label htmlFor="invitation-label">Classe ou groupe (facultatif)</Label>
            <Input
              id="invitation-label"
              value={form.label}
              maxLength={80}
              placeholder="Seconde 3"
              className="bg-white"
              onChange={(e) => setForm({ ...form, label: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="invitation-uses">Nombre d'élèves</Label>
            <Input
              id="invitation-uses"
              type="number"
              min={1}
              max={500}
              required
              value={form.maxUses}
              className="bg-white w-28"
              onChange={(e) => setForm({ ...form, maxUses: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="invitation-days">Durée (jours)</Label>
            <Input
              id="invitation-days"
              type="number"
              min={1}
              max={365}
              required
              value={form.days}
              className="bg-white w-28"
              onChange={(e) => setForm({ ...form, days: e.target.value })}
            />
          </div>
          <Button type="submit" disabled={busy} className="gap-2">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Créer un code
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default EstablishmentInvitations;

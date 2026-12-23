import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { GdprService } from '@/services/gdprService';
import { Loader2, Trash2, Download, RefreshCw, UserX, AlertTriangle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

// Nombre maximal de comptes effacés en une fois (même limite que la fonction serveur)
const PURGE_BATCH = 20;

const AdminGdprOps = () => {
  const [loading, setLoading] = useState({});
  const [purgeList, setPurgeList] = useState(null); // comptes à confirmer avant effacement
  const [deactivateConfirm, setDeactivateConfirm] = useState(false);
  const [searchParams] = useSearchParams();
  const requestedEmail = searchParams.get('email') ?? '';
  const [userEmail, setUserEmail] = useState(requestedEmail);
  const [userResult, setUserResult] = useState(null);
  const { toast } = useToast();

  // Exécute une opération : indicateur de chargement et message d'erreur communs.
  const runOp = async (key, operation) => {
    setLoading((prev) => ({ ...prev, [key]: true }));
    try {
      await operation();
    } catch (err) {
      console.error(err);
      toast({ variant: 'destructive', title: 'Erreur', description: err.message });
    } finally {
      setLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const success = (title, description) => toast({ title, description, className: 'bg-green-50 border-green-200' });

  const searchUser = (email) => {
    if (!email.trim()) return;
    setUserResult(null);
    runOp('search', async () => setUserResult((await GdprService.searchUser(email.trim())) || 'not_found'));
  };

  // Lien « Voir le compte » depuis Demandes RGPD : /admin/gdpr-ops?email=…
  useEffect(() => {
    searchUser(requestedEmail);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedEmail]);

  const deactivateUser = () => {
    setDeactivateConfirm(false);
    runOp('status', async () => {
      setUserResult(await GdprService.deactivateUser(userResult.id));
      success('Compte désactivé', 'La connexion est bloquée. Le compte pourra être effacé dans 30 jours.');
    });
  };

  const reactivateUser = () => runOp('status', async () => {
    setUserResult(await GdprService.reactivateUser(userResult.id));
    success('Compte réactivé', "L'utilisateur peut de nouveau se connecter.");
  });

  const exportUserData = () => runOp('export', async () => {
    const data = await GdprService.exportUser(userResult.id);
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `export_${userResult.email}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    success('Export téléchargé', data.tables_unavailable?.length ? `Tables non lues : ${data.tables_unavailable.join(', ')}` : undefined);
  });

  const previewPurge = () => runOp('purge', async () => {
    const { purgeable, deactivated } = await GdprService.previewPurge();
    if (purgeable.length === 0) {
      success('Rien à effacer', `${deactivated} compte(s) désactivé(s), aucun depuis plus de 30 jours.`);
    } else {
      setPurgeList(purgeable.slice(0, PURGE_BATCH));
    }
  });

  const confirmPurge = () => {
    const ids = purgeList.map((u) => u.id);
    setPurgeList(null);
    runOp('purge', async () => {
      const { purged, failed } = await GdprService.purge(ids);
      if (purged.includes(userResult?.id)) setUserResult(null);
      if (failed.length > 0) throw new Error(`${purged.length} compte(s) effacé(s), ${failed.length} en échec. Consultez les journaux de la fonction.`);
      success('Effacement terminé', `${purged.length} compte(s) effacé(s) définitivement.`);
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-900">Opérations RGPD</h2>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <UserX className="w-4 h-4 text-slate-500" /> Recherche & gestion d'un utilisateur
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Email de l'utilisateur..."
              value={userEmail}
              onChange={e => setUserEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && searchUser(userEmail)}
            />
            <Button onClick={() => searchUser(userEmail)} disabled={loading.search}>
              {loading.search ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Rechercher'}
            </Button>
          </div>

          {userResult === 'not_found' && (
            <p className="text-sm text-slate-500">Aucun utilisateur trouvé avec cet email.</p>
          )}

          {userResult && userResult !== 'not_found' && (
            <div className="border rounded-lg p-4 bg-slate-50 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm break-words">
                <div><span className="text-slate-500">Nom :</span> {userResult.first_name} {userResult.last_name}</div>
                <div><span className="text-slate-500">Email :</span> {userResult.email}</div>
                <div><span className="text-slate-500">Inscription :</span> {new Date(userResult.created_at).toLocaleDateString('fr-FR')}</div>
                <div><span className="text-slate-500">Statut :</span> {userResult.deactivated_at ? `🔴 Désactivé le ${new Date(userResult.deactivated_at).toLocaleDateString('fr-FR')}` : '🟢 Actif'}</div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button size="sm" variant="outline" disabled={loading.export} onClick={exportUserData}>
                  {loading.export ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Download className="w-3 h-3 mr-1" />}
                  Exporter les données
                </Button>
                {userResult.deactivated_at ? (
                  <Button size="sm" variant="outline" disabled={loading.status} onClick={reactivateUser}>
                    {loading.status ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <RefreshCw className="w-3 h-3 mr-1" />}
                    Réactiver le compte
                  </Button>
                ) : (
                  <Button size="sm" variant="destructive" disabled={loading.status} onClick={() => setDeactivateConfirm(true)}>
                    {loading.status ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Trash2 className="w-3 h-3 mr-1" />}
                    Désactiver le compte
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-slate-500" /> Opérations en masse
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" disabled={loading.purge} onClick={previewPurge} className="gap-2">
            {loading.purge ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            Effacer les comptes désactivés (&gt;30 jours)
          </Button>
          <p className="text-xs text-slate-400 mt-3">
            Efface définitivement le compte, le profil, toutes les données et les CV déposés. La liste des comptes
            concernés s'affiche avant confirmation. Chaque opération est inscrite au journal RGPD.
          </p>
        </CardContent>
      </Card>

      <Dialog open={deactivateConfirm} onOpenChange={setDeactivateConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Désactiver ce compte ?</DialogTitle>
            <DialogDescription>
              {userResult?.email} ne pourra plus se connecter. Vous pouvez annuler tant que le compte n'est pas effacé.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeactivateConfirm(false)}>Annuler</Button>
            <Button variant="destructive" onClick={deactivateUser}>Désactiver</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!purgeList} onOpenChange={(open) => !open && setPurgeList(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" /> Effacer {purgeList?.length} compte(s) ?
            </DialogTitle>
            <DialogDescription>Ces comptes et toutes leurs données seront effacés. C'est irréversible.</DialogDescription>
          </DialogHeader>
          <ul className="max-h-60 overflow-y-auto text-sm space-y-1 break-words">
            {purgeList?.map((u) => (
              <li key={u.id}>{u.email}, désactivé le {new Date(u.deactivated_at).toLocaleDateString('fr-FR')}</li>
            ))}
          </ul>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPurgeList(null)}>Annuler</Button>
            <Button variant="destructive" onClick={confirmPurge}>Effacer définitivement</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminGdprOps;

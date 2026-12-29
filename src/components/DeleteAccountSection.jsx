import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, Loader2, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const CONFIRM_WORD = 'SUPPRIMER';

/**
 * Droit à l'effacement (RGPD art. 17) : supprime définitivement le compte et toutes les données
 * associées, CV téléversés compris, via la fonction serveur delete-account (qui efface toujours le
 * compte de l'appelant, jamais un autre).
 */
const DeleteAccountSection = () => {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const canDelete = confirmText.trim().toUpperCase() === CONFIRM_WORD && !deleting;

  const handleDelete = async () => {
    if (!user?.id || !canDelete) return;
    setDeleting(true);
    const { error } = await supabase.functions.invoke('delete-account');
    if (error) {
      console.error('[DeleteAccount]', error);
      setDeleting(false);
      toast({
        variant: 'destructive',
        title: 'Suppression impossible',
        description: "Votre compte n'a pas pu être supprimé. Réessayez, ou écrivez-nous à contact@cleavenir.com.",
      });
      return;
    }
    // Le compte n'existe plus : la déconnexion peut échouer côté serveur, ce n'est pas bloquant.
    try { await signOut(); } catch { /* ignore */ }
    try { localStorage.clear(); sessionStorage.clear(); } catch { /* ignore */ }
    window.location.replace('/?compte=supprime');
  };

  return (
    <Card id="suppression" className="p-6 border-red-100">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-red-100 text-red-600 rounded-lg"><Trash2 className="w-5 h-5" /></div>
        <h2 className="text-lg font-bold text-slate-900">Supprimer mon compte</h2>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        Conformément au RGPD, vous pouvez effacer définitivement votre compte et vos données
        (profil, résultats de test, favoris, historique, conversations, CV). Seules les preuves de paiement
        exigées par la loi sont gardées, sans lien avec votre compte. Cette action est
        immédiate et <strong>irréversible</strong>. Pensez à télécharger vos données avant.
      </p>
      <AlertDialog open={open} onOpenChange={(v) => { if (!deleting) { setOpen(v); if (!v) setConfirmText(''); } }}>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" className="bg-red-600 hover:bg-red-700">
            <Trash2 className="mr-2 h-4 w-4" /> Supprimer définitivement mon compte
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" /> Supprimer votre compte ?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Toutes vos données seront effacées et ne pourront pas être récupérées. Pour confirmer,
              tapez <strong>{CONFIRM_WORD}</strong> ci-dessous.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder={CONFIRM_WORD}
            aria-label={`Tapez ${CONFIRM_WORD} pour confirmer`}
            autoComplete="off"
            disabled={deleting}
          />
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Annuler</AlertDialogCancel>
            <Button
              variant="destructive"
              className="bg-red-600 hover:bg-red-700"
              onClick={handleDelete}
              disabled={!canDelete}
            >
              {deleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash2 className="mr-2 h-4 w-4" />}
              Supprimer mon compte
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default DeleteAccountSection;

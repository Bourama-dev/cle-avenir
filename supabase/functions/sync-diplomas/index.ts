// Fonction retirée : écrivait dans diplomas et audit_logs sans vérifier l'appelant.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

// Fonction retirée : écrivait dans event_log, pour n'importe quel compte, sans vérifier l'appelant.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

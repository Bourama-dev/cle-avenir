// Fonction retirée : écrivait dans api_cache sans vérifier l'appelant ; plus utilisée par le site.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

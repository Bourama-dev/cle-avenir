// Fonction retirée : doublon de stripe-webhook, dont la vérification de signature (synchrone) échouait toujours sous Deno.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

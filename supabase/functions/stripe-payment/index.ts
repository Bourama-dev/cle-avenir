// Fonction retirée : créait des paiements Stripe (prix et adresses de retour libres) sans compte. Voir create-checkout-session.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

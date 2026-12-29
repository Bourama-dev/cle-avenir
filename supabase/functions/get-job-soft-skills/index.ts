// Fonction retirée : relais vers une API publique, sans limite de débit ; plus utilisée par le site.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

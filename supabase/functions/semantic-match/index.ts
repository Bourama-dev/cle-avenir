// Fonction retirée : appelait generate-embeddings avec la clé publique ; plus utilisée par le site.
import { gone } from '../_shared/gone.ts';

Deno.serve(gone);

# Fonctions Supabase

Aucune fonction ne doit être en ligne sans être dans ce dossier. Une fonction retirée garde un
`index.ts` d'une ligne qui répond « 410 » (`_shared/gone.ts`) jusqu'à sa suppression sur Supabase.

**La vérification JWT de Supabase ne suffit pas** : la clé publique du site la passe. Il faut vérifier le compte dans le code :

- appel à une IA : `aiFunction()` (`_shared/aiGuard.ts`) vérifie le compte, l'âge, la taille et le quota par utilisateur ;
- texte libre envoyé à une IA : `freeText: true`, ou `isDistress()` (`_shared/safety.ts`), pour donner les numéros d'aide sans envoyer le texte à l'IA ;
- données envoyées à une IA : jamais le profil entier, seulement les champs utiles, et tout texte libre passe par `redactorFor()`
  (`_shared/redact.ts`), qui masque le prénom, le nom et les coordonnées ;
- autre fonction réservée à un compte : `getAuthedUser()` (`_shared/auth.ts`) ;
- fonction publique en lecture seule : `guarded()` (`_shared/guard.ts`) limite le débit par visiteur.

## Tests

Les tests simulent Supabase et les fournisseurs : rien n'est écrit ni envoyé.

```sh
deno test -A --no-lock --config supabase/functions/tests/deno.json supabase/functions/tests
```

Les migrations sensibles (invitations, colonnes privées, suppression de compte) se testent sur un Postgres local :

```sh
supabase/tests/run.sh
```

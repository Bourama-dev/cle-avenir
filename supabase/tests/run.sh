#!/bin/sh
# Teste les migrations de correction sur un Postgres LOCAL (jamais la production).
# Usage : PSQL="psql -v ON_ERROR_STOP=1 -q" supabase/tests/run.sh
set -e
cd "$(dirname "$0")"
PSQL="${PSQL:-psql -v ON_ERROR_STOP=1 -q}"
DB=cleavenir_test_local
$PSQL -d postgres -c "drop database if exists $DB" -c "create database $DB"
$PSQL -d $DB < schema.sql
$PSQL -d $DB < ../migrations/20261229170000_establishment_invitations.sql
$PSQL -d $DB < invitations.test.sql
$PSQL -d $DB < ../migrations/20261229180000_establishment_private_columns.sql
$PSQL -d $DB < private_columns.test.sql
if [ -f ../migrations/20261229190000_delete_user_completely_full.sql ]; then
  $PSQL -d $DB < ../migrations/20261229190000_delete_user_completely_full.sql
  $PSQL -d $DB < delete_user.test.sql
fi
echo "Tests SQL : tout est bon"

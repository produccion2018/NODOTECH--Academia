#!/usr/bin/env bash
# Prueba esquema-nodotech.sql (migración 001) y las migraciones de docs/neon/migraciones en un PostgreSQL local
# que simula Neon (Neon Auth + Data API).
# Uso: PGHOST=... PGPORT=... PGUSER=postgres ./docs/neon/pruebas/ejecutar.sh
set -euo pipefail
cd "$(dirname "$0")"
psql -q -c "drop database if exists nodotech_neon" -c "create database nodotech_neon"
psql -q -d nodotech_neon -v ON_ERROR_STOP=1 -f neon-vacio.sql
psql -q -d nodotech_neon -v ON_ERROR_STOP=1 -f ../esquema-nodotech.sql
psql -q -d nodotech_neon -v ON_ERROR_STOP=1 -f ../esquema-nodotech.sql   # se puede ejecutar dos veces
psql -q -At -d nodotech_neon -f pruebas-neon.sql 2>&1 | grep -E "OK|FALLA|ERROR"
for m in ../migraciones/*.sql; do
  psql -q -d nodotech_neon -v ON_ERROR_STOP=1 -f "$m"
  psql -q -d nodotech_neon -v ON_ERROR_STOP=1 -f "$m"   # idempotente
done
psql -q -At -d nodotech_neon -f pruebas-002.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-004.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-006.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-008.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-009.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-010.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-011.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-012.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-013.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-014.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-015.sql 2>&1 | grep -E "OK|FALLA|ERROR"
psql -q -At -d nodotech_neon -f pruebas-016.sql 2>&1 | grep -E "OK|FALLA|ERROR"
./concurrencia.sh

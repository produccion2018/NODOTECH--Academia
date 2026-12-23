#!/usr/bin/env bash
# Prueba las migraciones y los permisos (RLS) en un PostgreSQL local que simula Supabase.
# Uso: PGHOST=... PGPORT=... PGUSER=postgres ./docs/supabase/pruebas/ejecutar.sh
set -euo pipefail
cd "$(dirname "$0")"
echo "### 1. Base actual (Lovable Cloud) + gestion-academica.sql"
psql -q -c "drop database if exists nodotech_prueba" -c "create database nodotech_prueba"
psql -q -d nodotech_prueba -v ON_ERROR_STOP=1 -f entorno-simulado.sql
psql -q -d nodotech_prueba -v ON_ERROR_STOP=1 -f ../gestion-academica.sql
psql -q -d nodotech_prueba -v ON_ERROR_STOP=1 -f ../gestion-academica.sql   # se puede ejecutar dos veces
psql -q -d nodotech_prueba -f pruebas-permisos.sql
echo "### 2. Supabase nuevo: esquema-base.sql + gestion-academica.sql"
psql -q -c "drop database if exists nodotech_nueva" -c "create database nodotech_nueva"
psql -q -d nodotech_nueva -v ON_ERROR_STOP=1 -f supabase-vacio.sql
psql -q -d nodotech_nueva -v ON_ERROR_STOP=1 -f ../esquema-base.sql
psql -q -d nodotech_nueva -v ON_ERROR_STOP=1 -f ../esquema-base.sql
psql -q -d nodotech_nueva -v ON_ERROR_STOP=1 -f ../gestion-academica.sql
psql -q -d nodotech_nueva -v ON_ERROR_STOP=1 -f ../gestion-academica.sql
psql -q -d nodotech_nueva -f pruebas-base-nueva.sql

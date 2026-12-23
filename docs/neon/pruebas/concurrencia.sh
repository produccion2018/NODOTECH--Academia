#!/usr/bin/env bash
# Caso 7 y 8: 20 solicitudes simultáneas con el mismo documento desde 20 cuentas: debe quedar UNA sola.
set -uo pipefail
psql -q -d nodotech_neon -c "insert into neon_auth.\"user\" select ('77777777-0000-0000-0000-' || lpad(g::text, 12, '0'))::uuid, 'Simultáneo', 's' || g || '@ejemplo.test' from generate_series(1, 20) g"
for g in $(seq 1 20); do
  uid="77777777-0000-0000-0000-$(printf %012d "$g")"
  psql -q -At -d nodotech_neon -c "select set_config('request.jwt.claims', '{\"sub\":\"$uid\",\"role\":\"authenticated\"}', false); set role authenticated; select public.ensure_my_account('S'); select public.submit_enrollment('course', 'react', 'React', 'Simultáneo', 'CC', '55566677$((g % 2))0', 's@ejemplo.test', '300', 'Cartagena', 'Centro', null, null, null, null, null, null, null, true);" >/dev/null 2>&1 &
done
wait
n=$(psql -q -At -d nodotech_neon -c "select count(*) from public.enrollments where full_name = 'Simultáneo'")
if [ "$n" = "2" ]; then echo "OK D7 20 pedidos simultáneos con 2 documentos dejan 2 solicitudes"; else echo "FALLA D7 quedaron $n"; fi

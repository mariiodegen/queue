-- Post-migration verification for 20261006000001_security_hardening.sql
-- Single query (your editor only shows the last statement's result).
-- Expected rows:
--   10x kind='policy'  (public RLS policies)
--    7x kind='fn'      (public functions)
--    1x kind='idx'     (bookings_one_active_per_user_shop)
--    1x kind='rls'     (all three tables rowsecurity=true)
--    1x kind='storage' (authenticated-only insert policy)

select * from (
  select 1 as ord, 'policy' as kind,
         tablename || ' | ' || policyname || ' | ' || cmd ||
         ' | roles: ' || array_to_string(roles, ',') as detail
  from pg_policies
  where schemaname = 'public'

  union all
  select 2, 'fn', p.proname || '(' || pg_get_function_arguments(p.oid) || ')'
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public'

  union all
  select 3, 'idx', indexdef
  from pg_indexes
  where indexname = 'bookings_one_active_per_user_shop'

  union all
  select 4, 'rls',
         tablename || ' rowsecurity=' || rowsecurity
  from pg_tables
  where schemaname = 'public'
    and tablename in ('shops', 'bookings', 'profiles')

  union all
  select 5, 'storage',
         policyname || ' | ' || cmd ||
         ' | roles: ' || array_to_string(roles, ',') ||
         ' | check: ' || coalesce(with_check, '-')
  from pg_policies
  where schemaname = 'storage'
    and tablename = 'objects'
) t
order by ord, kind, detail;

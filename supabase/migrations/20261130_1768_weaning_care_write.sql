-- MeYeuBe V17.22.68: enable real Supabase writes for weaning care events.
-- The initial care writer V15.4.0 rejected `weaning` before any insert.
-- This is an additive, idempotent patch. It neither rebuilds nor alters care rows,
-- milk stock, reservations, other care types, function grants or RLS.
-- Prerequisites: 20261025_1540_care_milk_api.sql and subsequent schema patches.
BEGIN;
DO $weaning_v1768$
DECLARE
  definition text;
  allowed_before text := 'typ not in (''feed'',''pump'',''transfer'',''sleep'',''diaper'',''pee'',''poop'',''temperature'',''medicine'',''spitup'',''discard'')';
  allowed_after text := 'typ not in (''feed'',''pump'',''transfer'',''sleep'',''diaper'',''pee'',''poop'',''temperature'',''medicine'',''spitup'',''discard'',''weaning'')';
  validate_anchor text := 'if typ in(''diaper'',''pee'',''poop'') and (amount<1 or amount<>trunc(amount))';
  validate_sql text := $validate_weaning$
 -- v17.22.68 weaning validation (care_event.extra; independent of milk ledger)
 if typ='weaning' then
   if coalesce(ev->>'unit','') not in ('g','ml') then
     raise exception 'VALIDATION: Đơn vị ăn dặm phải là g hoặc ml.';
   end if;
   if length(btrim(coalesce(ev#>>'{extra,dish}','')))=0 or
      length(ev#>>'{extra,dish}')>120 then
     raise exception 'VALIDATION: Vui lòng nhập tên món ăn (tối đa 120 ký tự).';
   end if;
   if jsonb_typeof(ev#>'{extra,prepared}') is distinct from 'number' then
     raise exception 'VALIDATION: Lượng chuẩn bị ăn dặm không hợp lệ.';
   end if;
   if (ev#>>'{extra,prepared}')::numeric<=0 or
      (ev#>>'{extra,prepared}')::numeric>9999 then
     raise exception 'VALIDATION: Lượng chuẩn bị phải từ 0 đến 9999 g/ml và lớn hơn 0.';
   end if;
   if amount> (ev#>>'{extra,prepared}')::numeric then
     raise exception 'VALIDATION: Lượng bé ăn vượt lượng chuẩn bị.';
   end if;
   if ev#>'{extra,discarded}' is not null then
     if jsonb_typeof(ev#>'{extra,discarded}') is distinct from 'number' then
       raise exception 'VALIDATION: Lượng bé bỏ không hợp lệ.';
     end if;
     if (ev#>>'{extra,discarded}')::numeric<0 or
        (ev#>>'{extra,discarded}')::numeric>(ev#>>'{extra,prepared}')::numeric or
        abs((ev#>>'{extra,prepared}')::numeric-(ev#>>'{extra,discarded}')::numeric-amount)>0.11 then
       raise exception 'VALIDATION: Lượng bé ăn phải bằng lượng chuẩn bị trừ lượng bỏ.';
     end if;
   end if;
 end if;
 $validate_weaning$;
BEGIN
  IF to_regprocedure('public.myb_care_write_v1540(text,text,uuid,jsonb)') IS NULL THEN
    RAISE EXCEPTION 'MIGRATION_DEPENDENCY: Missing myb_care_write_v1540; run previous migrations first.';
  END IF;
  SELECT pg_get_functiondef('public.myb_care_write_v1540(text,text,uuid,jsonb)'::regprocedure)
    INTO definition;
  IF position('-- v17.22.68 weaning validation' IN definition)>0 AND
     position(allowed_after IN definition)>0 THEN
    RAISE NOTICE 'V17.22.68 weaning support already applied; no changes.';
    RETURN;
  END IF;
  IF position(allowed_before IN definition)=0 OR
     position(validate_anchor IN definition)=0 OR
     position('-- v17.22.68 weaning validation' IN definition)>0 THEN
    RAISE EXCEPTION 'MIGRATION_ANCHOR: Existing care writer differs from expected version. Stop; do not overwrite custom code.';
  END IF;
  definition:=replace(definition,allowed_before,allowed_after);
  definition:=replace(definition,validate_anchor,validate_sql || E'\n ' || validate_anchor);
  EXECUTE definition;
  IF position(allowed_after IN pg_get_functiondef('public.myb_care_write_v1540(text,text,uuid,jsonb)'::regprocedure))=0 THEN
    RAISE EXCEPTION 'MIGRATION_CHECK: Weaning type was not enabled.';
  END IF;
END
$weaning_v1768$;
NOTIFY pgrst,'reload schema';
COMMIT;

-- V17.22.81: bounded extended delivery windows; existing delivery keys and history preserved.
begin;
create or replace function public.myb_notification_claim_v1660(p_subscription_id uuid,p_event_key text,p_expires_at timestamptz) returns jsonb
language plpgsql security definer set search_path=public,pg_temp as $$
declare r myb_notification_deliveries_v1660;t uuid:=gen_random_uuid();begin
 if p_expires_at<=clock_timestamp() or length(p_event_key)>500 or p_expires_at>clock_timestamp()+interval '8 days' then return jsonb_build_object('ok',false,'reason','expired');end if;
 if not exists(select 1 from push_subscriptions where id=p_subscription_id and enabled and deleted_at is null) then return jsonb_build_object('ok',false,'reason','disabled');end if;
 insert into myb_notification_deliveries_v1660(subscription_id,event_key,expires_at) values(p_subscription_id,p_event_key,p_expires_at) on conflict do nothing;
 select * into r from myb_notification_deliveries_v1660 where subscription_id=p_subscription_id and event_key=p_event_key for update;
 if r.state in ('sent','failed','expired') or r.attempts>=4 or r.expires_at<=clock_timestamp() or r.next_attempt_at>clock_timestamp() or r.lease_until>clock_timestamp() then return jsonb_build_object('ok',false,'reason',r.state);end if;
 update myb_notification_deliveries_v1660 set state='sending',attempts=attempts+1,token=t,lease_until=clock_timestamp()+interval '60 seconds',updated_at=clock_timestamp() where subscription_id=p_subscription_id and event_key=p_event_key;
 return jsonb_build_object('ok',true,'token',t,'attempt',r.attempts+1);
end$$;

revoke all on function public.myb_notification_claim_v1660(uuid,text,timestamptz) from public,anon,authenticated;
grant execute on function public.myb_notification_claim_v1660(uuid,text,timestamptz) to service_role;
create or replace function public.myb_notification_policy_v1781() returns jsonb language sql stable security definer set search_path=public,pg_temp as $$ select jsonb_build_object('ok',true,'version','17.22.81') $$;
revoke all on function public.myb_notification_policy_v1781() from public,anon,authenticated;
grant execute on function public.myb_notification_policy_v1781() to service_role;
commit;

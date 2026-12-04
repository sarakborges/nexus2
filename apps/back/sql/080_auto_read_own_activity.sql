begin;

create or replace function private.nexus_mark_actor_activity_read()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_read_at_ms bigint := floor(extract(epoch from clock_timestamp()) * 1000)::bigint;
begin
  if new.actor_profile_id is not null then
    insert into public.activity_notification_reads (
      account_id,
      activity_id,
      read_at_ms
    )
    select distinct
      membership.account_id,
      new.id,
      v_read_at_ms
    from public.account_profiles membership
    join public.accounts account
      on account.id = membership.account_id
     and account.deleted_at_ms is null
    where membership.profile_id = new.actor_profile_id
      and membership.deleted_at_ms is null
    on conflict (account_id, activity_id) do nothing;
  end if;

  return new;
end;
$function$;

revoke all on function private.nexus_mark_actor_activity_read()
  from public, authenticated;
grant execute on function private.nexus_mark_actor_activity_read()
  to anon;

drop trigger if exists nexus_mark_actor_activity_read on public.feed_activities;
create trigger nexus_mark_actor_activity_read
after insert or update of actor_profile_id on public.feed_activities
for each row execute function private.nexus_mark_actor_activity_read();

-- Apply the same rule to existing activity rows without removing them from the feed.
insert into public.activity_notification_reads (
  account_id,
  activity_id,
  read_at_ms
)
select distinct
  membership.account_id,
  activity.id,
  floor(extract(epoch from clock_timestamp()) * 1000)::bigint
from public.feed_activities activity
join public.account_profiles membership
  on membership.profile_id = activity.actor_profile_id
 and membership.deleted_at_ms is null
join public.accounts account
  on account.id = membership.account_id
 and account.deleted_at_ms is null
where activity.deleted_at_ms is null
on conflict (account_id, activity_id) do nothing;

notify pgrst, 'reload schema';

commit;

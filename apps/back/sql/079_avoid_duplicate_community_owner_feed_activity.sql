begin;

create or replace function private.nexus_sync_membership_feed()
returns trigger language plpgsql security invoker set search_path = ''
as $function$
declare
  v_community_created_at bigint;
begin
  if tg_op <> 'INSERT' then
    delete from public.feed_activities
     where id = 'community:' || old.profile_id::text || ':' || old.community_id::text;

    if old.type = 'owner' and not exists (
      select 1
      from public.community_relationships
      where community_id = old.community_id and type = 'owner'
    ) then
      delete from public.feed_activities
      where id = 'community-created:' || old.community_id::text;
    end if;
  end if;

  if tg_op <> 'DELETE' then
    if new.type in ('moderator', 'connection') then
      insert into public.feed_activities (
        id,
        type,
        actor_profile_id,
        community_id,
        role,
        updated_at_ms
      )
      values (
        'community:' || new.profile_id::text || ':' || new.community_id::text,
        'community_membership',
        new.profile_id,
        new.community_id,
        new.type,
        new.updated_at_ms
      )
      on conflict (id) do update
        set role = excluded.role,
            updated_at_ms = excluded.updated_at_ms,
            actor_profile_id = excluded.actor_profile_id,
            community_id = excluded.community_id;
    end if;

    if new.type = 'owner' then
      select created_at_ms
      into v_community_created_at
      from public.communities
      where id = new.community_id;

      if coalesce(v_community_created_at, 0) > 0 then
        insert into public.feed_activities (
          id,
          type,
          actor_profile_id,
          community_id,
          updated_at_ms
        )
        values (
          'community-created:' || new.community_id::text,
          'community_created',
          new.profile_id,
          new.community_id,
          v_community_created_at
        )
        on conflict (id) do update
          set actor_profile_id = excluded.actor_profile_id,
              community_id = excluded.community_id,
              updated_at_ms = excluded.updated_at_ms;
      end if;
    end if;
  end if;

  if tg_op = 'DELETE' then
    return old;
  end if;

  return new;
end;
$function$;

revoke all on function private.nexus_sync_membership_feed()
  from public, authenticated;
grant execute on function private.nexus_sync_membership_feed()
  to anon;

-- Remove the redundant owner-membership activity created by the previous trigger.
update public.feed_activities
set deleted_at_ms = floor(extract(epoch from clock_timestamp()) * 1000)::bigint
where type = 'community_membership'
  and role = 'owner'
  and deleted_at_ms is null;

notify pgrst, 'reload schema';

commit;

begin;

create or replace function public.nexus_get_owned_profiles(
  p_user_id uuid,
  p_page integer default 1
)
returns jsonb
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_total bigint := 0;
  v_total_pages integer := 1;
  v_page integer := 1;
  v_current_profile_id uuid;
  v_result jsonb;
begin
  if p_user_id is null or not exists (
    select 1
    from public.accounts account
    where account.id = p_user_id
      and account.deleted_at_ms is null
  ) then
    raise exception 'ACCOUNT_NOT_FOUND' using errcode = 'P0002';
  end if;

  select account.current_profile_id
  into v_current_profile_id
  from public.accounts account
  where account.id = p_user_id;

  select count(*)::bigint
  into v_total
  from public.account_profiles membership
  join public.profiles profile
    on profile.id = membership.profile_id
   and profile.deleted_at_ms is null
  where membership.account_id = p_user_id
    and membership.deleted_at_ms is null;

  v_total_pages := greatest(1, ceil(v_total::numeric / 20)::integer);
  v_page := least(greatest(coalesce(p_page, 1), 1), v_total_pages);

  with profile_summaries as materialized (
    select
      profile.id,
      profile.name,
      profile.url,
      profile.picture,
      profile.about,
      profile.type,
      profile.created_at_ms,
      profile.last_activity_ms,
      membership.position,
      (
        select count(distinct friend.id)::integer
        from public.relationships relationship
        join public.profiles friend
          on friend.id = case
            when relationship.profile_id = profile.id
              then relationship.related_profile_id
            else relationship.profile_id
          end
        where relationship.type = 'connection'
          and relationship.deleted_at_ms is null
          and (relationship.profile_id = profile.id
            or relationship.related_profile_id = profile.id)
          and friend.deleted_at_ms is null
          and friend.type = profile.type
      ) as friends_count,
      (
        select count(*)::integer
        from public.community_relationships membership_link
        join public.communities community
          on community.id = membership_link.community_id
         and community.deleted_at_ms is null
        where membership_link.profile_id = profile.id
          and membership_link.deleted_at_ms is null
          and membership_link.type in ('owner', 'moderator', 'connection')
          and community.privacy = 'public'
          and coalesce((
            select owner_profile.type
            from public.community_relationships owner_relationship
            join public.profiles owner_profile
              on owner_profile.id = owner_relationship.profile_id
             and owner_profile.deleted_at_ms is null
            where owner_relationship.community_id = community.id
              and owner_relationship.type = 'owner'
              and owner_relationship.deleted_at_ms is null
            order by owner_relationship.updated_at_ms, owner_relationship.profile_id
            limit 1
          ), community.type) = profile.type
      ) as communities_count,
      (
        select count(*)::integer
        from public.feed_activities activity
        where activity.deleted_at_ms is null
          and (
            activity.actor_profile_id = profile.id
            or activity.target_profile_id = profile.id
          )
          and not exists (
            select 1
            from public.activity_notification_reads read_state
            where read_state.account_id = p_user_id
              and read_state.activity_id = activity.id
              and read_state.deleted_at_ms is null
          )
      ) as notifications_count
    from public.account_profiles membership
    join public.profiles profile
      on profile.id = membership.profile_id
     and profile.deleted_at_ms is null
    where membership.account_id = p_user_id
      and membership.deleted_at_ms is null
  ),
  page_items as (
    select *
    from profile_summaries
    order by position, id
    offset ((v_page - 1) * 20)
    limit 20
  )
  select jsonb_build_object(
    'items',
    coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'id', item.id,
          'name', item.name,
          'url', item.url,
          'picture', item.picture,
          'about', item.about,
          'type', item.type,
          'createdAt', item.created_at_ms,
          'lastActivity', item.last_activity_ms,
          'friendsCount', item.friends_count,
          'communitiesCount', item.communities_count,
          'notificationsCount', item.notifications_count
        )
        order by item.position, item.id
      )
      from page_items item
    ), '[]'::jsonb),
    'currentProfile',
    (
      select jsonb_build_object(
        'id', current_profile.id,
        'name', current_profile.name,
        'url', current_profile.url,
        'picture', current_profile.picture,
        'about', current_profile.about,
        'type', current_profile.type,
        'createdAt', current_profile.created_at_ms,
        'lastActivity', current_profile.last_activity_ms,
        'friendsCount', current_profile.friends_count,
        'communitiesCount', current_profile.communities_count,
        'notificationsCount', current_profile.notifications_count
      )
      from profile_summaries current_profile
      where current_profile.id = v_current_profile_id
    ),
    'page', v_page,
    'pageSize', 20,
    'totalItems', v_total,
    'totalPages', v_total_pages
  )
  into v_result;

  return v_result;
end;
$function$;

revoke all on function public.nexus_get_owned_profiles(uuid, integer)
  from public, authenticated;
grant execute on function public.nexus_get_owned_profiles(uuid, integer)
  to anon;

notify pgrst, 'reload schema';

commit;

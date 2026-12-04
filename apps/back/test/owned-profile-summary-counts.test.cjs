const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const migration = readFileSync(
  join(__dirname, '../sql/078_owned_profile_summary_counts.sql'),
  'utf8'
)

function ownedProfilesFunction() {
  const start = migration.indexOf(
    'create or replace function public.nexus_get_owned_profiles('
  )
  assert.notEqual(start, -1)
  const end = migration.indexOf('$function$;', start)
  assert.notEqual(end, -1)
  return migration.slice(start, end)
}

const body = ownedProfilesFunction()

test('owned profile RPC returns paginated rows and the current profile separately', () => {
  assert.match(body, /'items'/i)
  assert.match(body, /'currentProfile'/i)
  assert.match(body, /where current_profile\.id = v_current_profile_id/i)
  assert.match(body, /'pageSize', 20/i)
  assert.match(body, /'totalItems', v_total/i)
  assert.match(body, /offset \(\(v_page - 1\) \* 20\)/i)
  assert.match(body, /limit 20/i)
})

test('owned profile rows include friend and community counts using the profile type', () => {
  assert.match(body, /as friends_count/i)
  assert.match(body, /relationship\.type = 'connection'/i)
  assert.match(body, /friend\.type = profile\.type/i)
  assert.match(body, /as communities_count/i)
  assert.match(body, /membership_link\.type in \('owner', 'moderator', 'connection'\)/i)
  assert.doesNotMatch(body, /community\.privacy\s*=\s*'public'/i)
  assert.match(body, /\) = profile\.type/i)
})

test('owned profile rows count unread activity records associated with each profile', () => {
  assert.match(body, /as notifications_count/i)
  assert.match(body, /activity\.actor_profile_id = profile\.id/i)
  assert.match(body, /activity\.target_profile_id = profile\.id/i)
  assert.match(body, /read_state\.account_id = p_user_id/i)
  assert.match(body, /read_state\.activity_id = activity\.id/i)
  assert.match(body, /read_state\.deleted_at_ms is null/i)
})

test('owned profile summary RPC excludes logically deleted account and profile data', () => {
  assert.match(body, /account\.deleted_at_ms is null/i)
  assert.match(body, /membership\.deleted_at_ms is null/i)
  assert.match(body, /profile\.deleted_at_ms is null/i)
  assert.match(body, /relationship\.deleted_at_ms is null/i)
  assert.match(body, /community\.deleted_at_ms is null/i)
  assert.match(body, /activity\.deleted_at_ms is null/i)
})

test('owned profile summary RPC retains its explicit backend-only grant', () => {
  assert.match(
    migration,
    /revoke all on function public\.nexus_get_owned_profiles\(uuid, integer\)\s+from public, authenticated/i
  )
  assert.match(
    migration,
    /grant execute on function public\.nexus_get_owned_profiles\(uuid, integer\)\s+to anon/i
  )
})

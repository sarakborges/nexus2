const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const migration = readFileSync(
  join(__dirname, '../sql/082_profile_page_community_visibility.sql'),
  'utf8'
)

function profilePageFunction() {
  const start = migration.indexOf(
    'create or replace function public.nexus_get_profile_page('
  )
  assert.notEqual(start, -1)
  const end = migration.indexOf('$function$;', start)
  assert.notEqual(end, -1)
  return migration.slice(start, end)
}

const body = profilePageFunction()

test('profile page resolves all profiles owned by the requesting account', () => {
  assert.match(body, /v_owned_profile_ids uuid\[\]/i)
  assert.match(body, /array_agg\(membership\.profile_id order by membership\.position\)/i)
  assert.match(body, /membership\.deleted_at_ms is null/i)
  assert.match(body, /membership\.profile_id = any\(v_owned_profile_ids\)/i)
})

test('profile preview count and items share the current community visibility rules', () => {
  const visibilityBlocks = body.match(
    /community\.privacy in \('public', 'private'\)[\s\S]*?membership\.profile_id = any\(v_owned_profile_ids\)/gi
  ) ?? []
  assert.equal(visibilityBlocks.length, 2)
  assert.doesNotMatch(body, /community\.privacy = 'public'/i)
  assert.match(body, /membership\.type in \('owner', 'moderator', 'connection'\)/i)
  assert.match(body, /community\.deleted_at_ms is null/i)
  assert.match(body, /owner_relationship\.deleted_at_ms is null/i)
})

test('unlisted communities are only included for an account that owns the profile', () => {
  assert.match(
    body,
    /community\.privacy in \('public', 'private'\)\s+or \(\s+membership\.type = 'owner'\s+and membership\.profile_id = any\(v_owned_profile_ids\)\s+\)/i
  )
})

test('profile page RPC keeps its existing execute grant contract', () => {
  assert.match(
    migration,
    /revoke all on function public\.nexus_get_profile_page\(text,uuid\) from public, authenticated/i
  )
  assert.match(
    migration,
    /grant execute on function public\.nexus_get_profile_page\(text,uuid\) to anon/i
  )
})

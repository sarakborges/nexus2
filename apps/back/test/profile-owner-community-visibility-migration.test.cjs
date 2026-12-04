const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const migration = readFileSync(
  join(__dirname, '../sql/081_profile_owner_community_visibility.sql'),
  'utf8'
)

const functionStart = migration.indexOf(
  'create or replace function public.nexus_get_profile_directory_page('
)
assert.notEqual(functionStart, -1)
const functionEnd = migration.indexOf('$function$;', functionStart)
assert.notEqual(functionEnd, -1)
const directoryFunction = migration.slice(functionStart, functionEnd)

test('profile owners can see public, private and unlisted communities on their own profile', () => {
  const ownerVisibility =
    "community.privacy in ('public','private')"
  const ownerUnlistedVisibility =
    "membership.type = 'owner' and membership.profile_id = any(v_owned_profile_ids)"

  assert.equal(
    directoryFunction.split(ownerVisibility).length - 1,
    2
  )
  assert.equal(
    directoryFunction.split(ownerUnlistedVisibility).length - 1,
    2
  )
})

test('private communities are visible to profile visitors while unlisted communities remain owner-only', () => {
  assert.match(
    directoryFunction,
    /community\.privacy in \('public','private'\)\s+or\s+\(membership\.type = 'owner' and membership\.profile_id = any\(v_owned_profile_ids\)\)/
  )
  assert.doesNotMatch(
    directoryFunction,
    /community\.privacy in \('public','private','unlisted'\)/
  )
  assert.doesNotMatch(
    migration,
    /create or replace function public\.nexus_search_entities/
  )
})

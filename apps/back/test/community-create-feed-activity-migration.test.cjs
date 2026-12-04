const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const migration = readFileSync(
  join(__dirname, '../sql/079_avoid_duplicate_community_owner_feed_activity.sql'),
  'utf8'
)

const functionStart = migration.indexOf(
  'create or replace function private.nexus_sync_membership_feed()'
)
assert.notEqual(functionStart, -1)
const functionEnd = migration.indexOf('$function$;', functionStart)
assert.notEqual(functionEnd, -1)
const triggerFunction = migration.slice(functionStart, functionEnd)

test('community creation writes one creation activity, not an owner membership activity', () => {
  const membershipStart = triggerFunction.indexOf(
    "if new.type in ('moderator', 'connection') then"
  )
  assert.notEqual(membershipStart, -1)
  const membershipEnd = triggerFunction.indexOf('end if;', membershipStart)
  assert.notEqual(membershipEnd, -1)
  const membershipBranch = triggerFunction.slice(membershipStart, membershipEnd)

  assert.match(membershipBranch, /'community_membership'/)
  assert.doesNotMatch(membershipBranch, /owner/)
  assert.match(
    triggerFunction,
    /if new\.type = 'owner' then[\s\S]*?'community-created:' \|\| new\.community_id::text[\s\S]*?'community_created'/
  )
})

test('existing owner membership activities are hidden from the feed', () => {
  assert.match(
    migration,
    /update public\.feed_activities[\s\S]*?type = 'community_membership'[\s\S]*?role = 'owner'[\s\S]*?deleted_at_ms is null/
  )
  assert.match(migration, /begin;[\s\S]*commit;/)
})

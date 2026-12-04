const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

const migration = readFileSync(
  join(__dirname, '../sql/080_auto_read_own_activity.sql'),
  'utf8'
)

const functionStart = migration.indexOf(
  'create or replace function private.nexus_mark_actor_activity_read()'
)
assert.notEqual(functionStart, -1)
const functionEnd = migration.indexOf('$function$;', functionStart)
assert.notEqual(functionEnd, -1)
const triggerFunction = migration.slice(functionStart, functionEnd)

test('activities authored by an owned profile are marked read for that account', () => {
  assert.match(
    triggerFunction,
    /membership\.profile_id = new\.actor_profile_id/
  )
  assert.match(triggerFunction, /membership\.deleted_at_ms is null/)
  assert.match(triggerFunction, /account\.deleted_at_ms is null/)
  assert.match(
    triggerFunction,
    /insert into public\.activity_notification_reads/
  )
  assert.match(
    triggerFunction,
    /on conflict \(account_id, activity_id\) do nothing/
  )
  assert.match(
    migration,
    /after insert or update of actor_profile_id on public\.feed_activities/
  )
})

test('existing self-authored activities are marked read but remain in the feed', () => {
  assert.match(
    migration,
    /insert into public\.activity_notification_reads[\s\S]*?from public\.feed_activities activity/
  )
  assert.match(migration, /where activity\.deleted_at_ms is null/)
  assert.match(migration, /return new;/)
  assert.match(migration, /begin;[\s\S]*commit;/)
})

require('reflect-metadata')

const assert = require('node:assert/strict')
const { test } = require('node:test')
const { validateSync } = require('class-validator')
const {
  CreateProfileDto,
  UpdateProfileDto,
  CreateCommunityDto,
  UpdateCommunityDto,
  MessageDto,
  ProfileMessagesPageDto,
  CommunitiesPageDto,
  ProfileMessageFavoriteDto,
  ProfilePostDto,
  SearchDto,
  CreateForumTopicDto,
  CreateForumReplyDto
} = require('../dist/api/domain/domain.dto.js')

function hasLengthError(Dto, payload, property) {
  const instance = Object.assign(new Dto(), payload)
  return validateSync(instance).some((error) => error.property === property)
}

const profile = (about) => ({
  name: 'Profile',
  picture: '',
  about,
  type: 'social'
})
const community = (about) => ({
  name: 'Community',
  picture: '',
  about,
  privacy: 'public',
  ownerProfileId: '550e8400-e29b-41d4-a716-446655440000'
})
const updateProfile = (about) => ({
  name: 'Profile',
  picture: '',
  about
})
const updateCommunity = (about) => ({
  name: 'Community',
  picture: '',
  about,
  privacy: 'public'
})
const message = (content) => ({
  fromProfileId: '550e8400-e29b-41d4-a716-446655440000',
  content
})
const topic = (content) => ({
  profileId: '550e8400-e29b-41d4-a716-446655440000',
  title: 'Topic',
  content
})
const reply = (content) => ({
  profileId: '550e8400-e29b-41d4-a716-446655440000',
  content
})

const cases = [
  ['profile about', CreateProfileDto, profile, 'about'],
  ['profile update about', UpdateProfileDto, updateProfile, 'about'],
  ['community about', CreateCommunityDto, community, 'about'],
  ['community update about', UpdateCommunityDto, updateCommunity, 'about'],
  ['profile message', MessageDto, message, 'content'],
  ['forum topic', CreateForumTopicDto, topic, 'content'],
  ['forum reply', CreateForumReplyDto, reply, 'content']
]

for (const [label, Dto, makePayload, property] of cases) {
  test(`${label} accepts exactly 8000 HTML characters`, () => {
    assert.equal(
      hasLengthError(Dto, makePayload('x'.repeat(8000)), property),
      false
    )
  })

  test(`${label} rejects 8001 HTML characters`, () => {
    assert.equal(
      hasLengthError(Dto, makePayload('x'.repeat(8001)), property),
      true
    )
  })
}

test('profile message page tabs accept all and favorites only', () => {
  assert.equal(
    validateSync(
      Object.assign(new ProfileMessagesPageDto(), { messageTab: 'favorites' })
    ).length,
    0
  )
  assert.equal(
    validateSync(
      Object.assign(new ProfileMessagesPageDto(), { messageTab: 'all' })
    ).length,
    0
  )
  assert.ok(
    validateSync(
      Object.assign(new ProfileMessagesPageDto(), { messageTab: 'other' })
    ).length > 0
  )
})

test('community page tabs accept all and managed only', () => {
  assert.equal(
    validateSync(
      Object.assign(new CommunitiesPageDto(), { communityTab: 'managed' })
    ).length,
    0
  )
  assert.equal(
    validateSync(
      Object.assign(new CommunitiesPageDto(), { communityTab: 'all' })
    ).length,
    0
  )
  assert.ok(
    validateSync(
      Object.assign(new CommunitiesPageDto(), { communityTab: 'unknown' })
    ).length > 0
  )
})

test('message favorite requires a boolean state', () => {
  assert.equal(
    validateSync(
      Object.assign(new ProfileMessageFavoriteDto(), {
        actorProfileId: '550e8400-e29b-41d4-a716-446655440000',
        isFavorite: true
      })
    ).length,
    0
  )
  assert.ok(
    validateSync(
      Object.assign(new ProfileMessageFavoriteDto(), {
        actorProfileId: '550e8400-e29b-41d4-a716-446655440000',
        isFavorite: 'yes'
      })
    ).length > 0
  )
})

test('profile posts accept 8000 characters and reject 8001', () => {
  assert.equal(
    hasLengthError(ProfilePostDto, { content: 'x'.repeat(8000) }, 'content'),
    false
  )
  assert.equal(
    hasLengthError(ProfilePostDto, { content: 'x'.repeat(8001) }, 'content'),
    true
  )
})

test('search DTO accepts empty and omitted queries for listing mode', () => {
  assert.equal(validateSync(new SearchDto()).length, 0)
  assert.equal(
    validateSync(Object.assign(new SearchDto(), { query: '' })).length,
    0
  )
  assert.equal(
    validateSync(Object.assign(new SearchDto(), { query: '   ' })).length,
    0
  )
  assert.ok(
    validateSync(Object.assign(new SearchDto(), { query: 'x'.repeat(121) }))
      .length > 0
  )
})

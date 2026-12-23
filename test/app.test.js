import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildApp } from '../src/app.js';
import { Event } from '../src/event.js';

test('serves the page, the cards and the health check', async (t) => {
  const app = buildApp();
  t.after(() => app.close());
  const page = await app.inject('/');
  assert.equal(page.statusCode, 200);
  assert.match(page.body, /Calm Companion/);
  assert.equal((await app.inject('/api/cards')).json().length, 6);
  assert.deepEqual((await app.inject('/api/health')).json(), { ok: true });
});

test('never serves files outside the web folder', async (t) => {
  const app = buildApp();
  t.after(() => app.close());
  for (const url of ['/../package.json', '/%2e%2e/package.json', '/data/events.jsonl']) {
    assert.notEqual((await app.inject(url)).statusCode, 200, url);
  }
});

const base = { id: 'evt_1', timestamp: '2026-12-23T18:15:00+07:00' };
const sound = { ...base, source: 'listener', type: 'distress_sound', audio_class: 'crying', duration_sec: 40, peak_dbfs: -12.5, preceding_sounds: ['Blender'], calm_audio_playing: false };

test('accepts each kind of event', () => {
  for (const event of [
    { ...base, source: 'caregiver', type: 'card_request', card: 'too_loud' },
    { ...base, source: 'caregiver', type: 'calm_audio', playing: true },
    { ...base, source: 'caregiver', type: 'episode_resolved', intensity: 2, what_helped: ['water'], note: 'Blender' },
    sound,
  ]) assert.ok(Event.safeParse(event).success, event.type);
});

test('refuses unknown cards, wrong intensity and extra fields such as audio', () => {
  for (const event of [
    { ...base, source: 'caregiver', type: 'card_request', card: 'tv' },
    { ...base, source: 'caregiver', type: 'episode_resolved', intensity: 4, what_helped: [] },
    { ...sound, audio: 'UklGRg==' },
    { ...sound, source: 'caregiver' },
  ]) assert.equal(Event.safeParse(event).success, false);
});

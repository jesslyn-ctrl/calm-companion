import { Event } from '../src/event';

const base = { id: 'evt_1', timestamp: '2026-12-23T18:15:00+07:00' };
const sound = { ...base, source: 'listener', type: 'distress_sound', audio_class: 'crying', duration_sec: 40, peak_dbfs: -12.5, preceding_sounds: ['Blender'], calm_audio_playing: false };

test.each([
  { ...base, source: 'caregiver', type: 'card_request', card: 'too_loud' },
  { ...base, source: 'caregiver', type: 'calm_audio', playing: true },
  { ...base, source: 'caregiver', type: 'episode_resolved', intensity: 2, what_helped: ['water'], note: 'Blender' },
  { ...base, source: 'caregiver', type: 'correction', target: 'evt_2', cancelled: true },
  sound,
])('accepts $type', (event) => expect(Event.safeParse(event).success).toBe(true));

test.each([
  ['an unknown card', { ...base, source: 'caregiver', type: 'card_request', card: 'tv' }],
  ['a wrong intensity', { ...base, source: 'caregiver', type: 'episode_resolved', intensity: 4, what_helped: [] }],
  ['a correction without a target', { ...base, source: 'caregiver', type: 'correction', cancelled: true }],
  ['audio', { ...sound, audio: 'UklGRg==' }],
  ['a wrong source', { ...sound, source: 'caregiver' }],
])('refuses %s', (_, event) => expect(Event.safeParse(event).success).toBe(false));

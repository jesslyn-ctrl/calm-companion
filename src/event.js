import { z } from 'zod';
import { cards } from './cards.js';

// One saved event. Events are only ever added, never edited.
const base = {
  id: z.string().regex(/^evt_[A-Za-z0-9-]+$/),
  timestamp: z.iso.datetime({ offset: true }),
};
const caregiver = { ...base, source: z.literal('caregiver') };
const sounds = z.array(z.string().max(60)).max(10);

export const helped = ['quiet_room', 'water', 'snack', 'headphones', 'wait_it_out', 'other'];

export const Event = z.discriminatedUnion('type', [
  z.strictObject({ ...caregiver, type: z.literal('card_request'), card: z.enum(cards.map((c) => c.id)) }),
  // Marks another event as a mistake, or restores it. Nothing is erased.
  z.strictObject({ ...caregiver, type: z.literal('correction'), target: base.id, cancelled: z.boolean() }),
  // Lets the sound listener ignore the calm audio it would otherwise hear.
  z.strictObject({ ...caregiver, type: z.literal('calm_audio'), playing: z.boolean() }),
  z.strictObject({
    ...caregiver,
    type: z.literal('episode_resolved'),
    intensity: z.number().int().min(1).max(3),
    duration_sec: z.number().int().min(0).max(86400).optional(),
    what_helped: z.array(z.enum(helped)).max(helped.length),
    note: z.string().max(280).optional(), // Stays on this device.
  }),
  z.strictObject({
    ...base,
    source: z.literal('listener'),
    type: z.literal('distress_sound'),
    audio_class: z.enum(['screaming', 'crying', 'loud_noise']),
    duration_sec: z.number().min(0).max(86400),
    // Relative to full scale (0 is the loudest possible). It is not a real-world sound level.
    peak_dbfs: z.number().max(0),
    preceding_sounds: sounds,
    calm_audio_playing: z.boolean(),
  }),
]);

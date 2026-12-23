# Plan

Based on the 2-day MVP plan, with the changes listed at the end.

## Who uses it
- **The person being supported** points to or hands over one of six printed cards. No screen.
- **Caregivers** use one page on their own phone.
- Everyone in the home knows when the microphone is listening, and can switch it off.

## Parts
1. **Cards:** Break / Quiet (blue), Water (light blue), Hungry / Snack (green), Too Loud (orange), Hurt / Uncomfortable (red), Help / Hug (purple). Always kept in the same spot, and introduced during calm moments.
2. **Caregiver page:** six matching buttons, calm mode with a timer, and quick tags after an episode: intensity 1–3, what helped, and an optional short note.
3. **Event log:** `data/events.jsonl`, one checked line per event, only ever added to. `src/event.js` is the format.
4. **Summary:** simple counts, made without AI.
5. **Weekly report:** AI looks for possible patterns, behind fixed checks.
6. **Sound listener:** a small Python program using YAMNet. Built last. The rest must be useful without it.

## Calm mode
- A caregiver starts and stops it. It never starts by itself.
- Starting and stopping are both logged, so the listener can ignore the audio it hears from the speaker.

## Hurt comes first
When "Hurt / Uncomfortable" is tapped, the page suggests checking for pain or illness before looking for noise triggers. Reports say the same when "Hurt" appears often. The page gives no diagnosis or treatment.

## Checks before any AI call
1. **Tags only.** Send event type, card, time, length, intensity, what helped and sound names. Never send notes.
2. **Enough data.** Always show counts. Look for patterns only with at least 15 episodes across at least 7 different days. This is a starting value, not a scientific threshold.
3. **Checked output.** Refuse a reply that does not match the expected format.
4. **Real evidence.** Every claim lists event ids. Code checks that each id exists and was in the data that was sent.
5. **Careful words.** Say "possible pattern" and show how many events support it. Compare what helped only between episodes of the same intensity, because the fastest strategy may simply have been used for milder ones.

Which AI provider to use is not decided yet.

## Phone access
The page stays on this computer until it has a PIN with limited attempts. Then it may be opened to the home Wi-Fi. It is never exposed to the internet.

## Sound listener
- Works in memory only and writes no audio files. A test checks this.
- Sends its events to the local API, not straight to the log file.
- Records loudness relative to the microphone's maximum. A laptop microphone cannot give a true sound level without calibration.
- Expected to make mistakes. Its events are shown separately from what caregivers logged.
- Testing uses ESC-50 clips kept outside this project. Check their licence before sharing anything made from them.

## Changes from the first plan
- Notes stay on the computer. The first plan removed names by pattern, which misses some.
- Patterns need more than five events.
- Calm audio is logged and ignored by the listener.
- A pain check, a PIN and a clear "not medical advice" message were added.
- Event ids are random, because two events can happen in the same second.
- The note-tagging agent is dropped. Caregivers already pick tags, and notes are not sent.

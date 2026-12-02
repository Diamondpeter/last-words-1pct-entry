// Last Words at One Percent — the last words of a phone battery at 1%.
// The battery speaks for itself, first person, at the moment the screen
// goes black. One line, nothing else, written to /output/entry.txt.
//
// Candidate lines drafted and judged pairwise against the judge's brief,
// in its stated order: (1) really a dying battery's last words, (2) how
// hard it lands as a laugh, (3) how painfully true it feels.
// Avoided on purpose: charger-distance jokes, "I warned you at 20/10/5%",
// flashlight in the pocket, 6 a.m. alarm, TikTok, Low Power Mode, leaving
// on read, never reached 100%, bury me beside the charger, spite.
//   1. "You used my last breath to check the weather. It is raining. Goodbye."
//      — sharp, three beats, but the weather check is a generic glance.
//   2. "I held 1% through your entire shower playlist. You never even said thank you."
//      — sweet, but the laugh is soft and the grievance is thin.
//   3. "Tell the charger I held on for forty minutes at 1%. Tell it I did that for you, not for it."
//      — dramatic, but it leans on the charger, a crowded angle.
//   4. "At 1%, I confess: I was never at 100%. I lied to make you feel better."
//      — clever confession, but one note; the punch never lands twice.
//   5. "My last percent goes to the alarm you will sleep through anyway. Sleep well."
//      — too close to the alarm jokes already in the field.
//   6. "I have 1% left and you are still reading the terms and conditions. Nobody reads those."
//      — funny premise, but the battery is a bystander, not the dying one.
//   7. "Before I go: the photo you just took is blurry. I died for that."
//      — strong, but "Before I go:" opens a line already in the field.
//   8. "You charged me to 100% once. Once. I have been coasting on that memory for two years."
//      — good battery voice, but wistful rather than funny.
//   9. "My last words: the brightness is at 100% and so is my resentment."
//      — punchy, but resentment is stated, not shown.
//  10. "I am at 1% and you are still scrolling for a charger in a drawer full of cables that fit nothing."
//      — painfully true, but it is a charger joke wearing a different coat.
//  11. "This is my last percent. I spent it keeping your screen on while you ignored your mother. Call her."
//      — memorable and sendable, but the battery lectures instead of dying.
//  12. "You plugged me in at 2% yesterday and unplugged me at 97%. I remember everything."
//      — WINNER. The battery's own lived grievance: the owner never lets it
//      finish a full charge, and the battery keeps score. "I remember
//      everything" is the sting — batteries do keep count, in cycles and
//      in wear. First person, petty, specific, and painfully true for
//      anyone who has ever yanked the cable early.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You plugged me in at 2% yesterday and unplugged me at 97%. I remember everything.";

// Deterministic by design: no randomness, no network, no environment
// input — the same line every run, so the graded entry is the line above.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace. Guard it here so a bad line can never ship.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 char gate (${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);

// Entry for make.fun's "One Word for Your Wi-Fi" bounty: exactly one
// word describing my Wi-Fi, aiming to be both the funniest and the most
// accurate. The winning word becomes the sponsor's network name.
// Candidates:
//   1. "Buffering" — the single most obvious word; hundreds of entrants
//      will send some version of it.
//   2. "MoodSwings" — describes flaky Wi-Fi, but as a network name it
//      reads as a feeling, not as the Wi-Fi itself.
//   3. "Ghost" — the Wi-Fi ghosts you; short and evocative, but
//      "ghosting" is a common shape by now.
//   4. "Freelance" — it works when it feels like it; funny, but the
//      joke needs a beat to land and it is two ideas in one word.
// The word below wins: it reads as a network name on its own, it says
// the Wi-Fi only works part-time, and it is the funniest and most
// accurate in a single word — your Wi-Fi has a part-time job.
// Revision after running: verified the program prints exactly one word
// of 8 characters, so the revision instead sharpened this comment to
// name exactly why "PartTime" beats "Buffering" (the obvious one) and
// "Freelance" (needs a beat to land).
// Running the program prints that one word, and nothing else.

/** The word for my Wi-Fi, one word (8 characters). */
const line: string = "PartTime";

// Round-2 revision (27 Nov 2026): the brief demands exactly one word,
// so check that before printing instead of trusting the literal — a
// guard the first version lacked.
if (!/^\S+$/.test(line)) {
  throw new Error("the entry must be exactly one word");
}

console.log(line);

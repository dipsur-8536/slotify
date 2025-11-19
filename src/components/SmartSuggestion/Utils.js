// utils.js
export const LOCAL_KEY = "smart_suggestion_slots_v1";

export function loadSlots(defaultSlots) {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(defaultSlots));
      return defaultSlots;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error("loadSlots error", e);
    return defaultSlots;
  }
}

export function saveSlots(slots) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(slots));
  } catch (e) {
    console.error("saveSlots error", e);
  }
}

/**
 * suggestSlot(slots, strongPrefs, optionalPrefs)
 * - strongPrefs: array of tags that must exist (all)
 * - optionalPrefs: array of tags to prefer (score)
 */
export function suggestSlot(slots, strongPrefs = [], optionalPrefs = []) {
  const empty = slots.filter(s => s.status === "empty");
  if (!empty.length) return null;

  // 1) match all strongPrefs
  if (strongPrefs.length) {
    const allStrong = empty.filter(s =>
      strongPrefs.every(sp => s.tags.includes(sp))
    );
    if (allStrong.length) return allStrong[0];
  }

  // 2) match any optionalPrefs (rank by matches count)
  if (optionalPrefs.length) {
    const scored = empty
      .map(s => {
        const matches = optionalPrefs.reduce((acc, p) => acc + (s.tags.includes(p) ? 1 : 0), 0);
        return { slot: s, score: matches };
      })
      .sort((a,b) => b.score - a.score);
    if (scored[0].score > 0) return scored[0].slot;
  }

  // 3) fallback: first empty
  return empty[0];
}
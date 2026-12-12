export const useOptions = [
  {
    id: "gaming",
    name: "Gaming",
    detail: "Casual, competitive, or a bit of both",
    icon: "game",
  },
  {
    id: "study",
    name: "Study or office work",
    detail: "Documents, classes, and getting it done",
    icon: "study",
  },
  {
    id: "programming",
    name: "Programming",
    detail: "Writing code and building things",
    icon: "code",
  },
  {
    id: "creation",
    name: "Content creation",
    detail: "Design, video, music, and photography",
    icon: "create",
  },
  {
    id: "browsing",
    name: "Everyday browsing",
    detail: "The web, streaming, and staying connected",
    icon: "globe",
  },
  {
    id: "older",
    name: "Reviving an older computer",
    detail: "Exploring options for an aging device",
    icon: "refresh",
  },
] as const;

export type UseId = (typeof useOptions)[number]["id"];

export const activitySuggestions: Record<UseId, readonly string[]> = {
  gaming: ["VALORANT", "Dota 2"],
  study: ["Google Docs", "Google Sheets", "Google Slides", "Google Drive"],
  programming: ["VS Code"],
  creation: ["Photoshop", "Final Cut Pro"],
  browsing: ["Google Docs", "Google Drive"],
  older: ["Google Docs", "Google Drive"],
};

export const fallbackSuggestions: readonly string[] = [
  "Google Docs",
  "Google Drive",
  "VS Code",
];

/** Returns deduplicated, activity-relevant suggestions matching compatibility snapshot names. */
export function getSuggestionsForUses(uses: readonly string[]): string[] {
  const picks = uses.flatMap(
    (use) => activitySuggestions[use as UseId] ?? [],
  );
  return [...new Set(picks.length ? picks : fallbackSuggestions)];
}

export const refineSteps = [
  "model",
  "cpu",
  "gpu",
  "ram",
  "storage",
  "mustHaves",
  "alternatives",
  "priorities",
  "comfort",
] as const;
export const totalRefine = refineSteps.length;

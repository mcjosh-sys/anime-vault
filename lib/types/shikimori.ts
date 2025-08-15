export interface Anime {
    id:             number;
    name:           string;
    russian:        string;
    image:          AnimeImage;
    url:            string;
    kind:           string;
    score:          string;
    status:         string;
    episodes:       number;
    episodes_aired: number;
    aired_on:       string | null;
    released_on:    string | null;
}

export interface AnimeImage {
    original: string;
    preview:  string;
    x96:      string;
    x48:      string;
}

export const AimeOrders = ['ranked', 'kind', 'name', 'popularity', 'episodes', 'aired_on', 'status', 'random'] as const;
export const AnimeStatuses = ['ongoing', 'released', 'anons'] as const;
export const AnimeKinds = ['tv', 'movie', 'ova', 'ona', 'special', 'tv_special', 'music'] as const;
export const AnimeSeasons = ['winter', 'spring', 'summer', 'autumn'] as const;
export const AnimeDurations = {
    all: 'all',
    S: 'less than 10 minutes',
    D: 'less than 30 minutes',
    F: 'more than 30 minutes',
} as const
export const AnimeRatings = {
  none: "no rating",
  g: "g - all ages",
  pg: "pg - children",
  pg_13: "pg-13 - teens 13 or older",
  r: "r - 17+ (violence & profanity)",
  r_plus: "r+ - mild nudity (may also contain violence & profanity)",
  rx: "rx - Hentai (extreme sexual content/nudity)",
} as const;

export type AnimeOrder = (typeof AimeOrders)[number];
export type AnimeStatus = (typeof AnimeStatuses)[number];
export type AnimeKind = (typeof AnimeKinds)[number];
export type AnimeSeason = `${(typeof AnimeSeasons)[number]}_${number}`
export type AnimeDuration = keyof typeof AnimeDurations;
export type AnimeRating = keyof typeof AnimeRatings;

export interface AnimeQuery {
    page?: number;
    limit?: number;
    order?: AnimeOrder;
    status?: AnimeStatus;
    kind?: AnimeKind;
    season?: AnimeSeason;
    duration?: AnimeDuration;
    rating?: AnimeRating;
    search?: string;
}

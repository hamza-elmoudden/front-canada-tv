// The only place the site's numeric service claims live. Change a figure here, never inline.
// The plan cards, meta descriptions and FAQ come from Sanity: keep those in step with these values.
export const CLAIMS = {
  channels: { en: "10,000+", fr: "10 000+" },
  vod: { en: "60,000+", fr: "60 000+" },
  uptime: { en: "99%", fr: "99 %" },
} as const;

/**
 * Plan texts written in Sanity still quote an older channel count ("31 500+", "Plus de 31 500").
 * Rewrites any such figure to CLAIMS.channels so the site states one number everywhere.
 */
const OLD_CHANNEL_COUNT = /(?:Plus de\s+|Over\s+)?31[\s\u00a0\u202f,.]?500\+?/gi;
export function normalizeChannelCount(text: string | undefined, locale: "en" | "fr") {
  return text?.replace(OLD_CHANNEL_COUNT, CLAIMS.channels[locale]);
}

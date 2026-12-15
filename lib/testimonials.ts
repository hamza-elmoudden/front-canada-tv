/** Regional-indicator flag emoji for an ISO alpha-2 code ("CA" → 🇨🇦). */
export function flagEmoji(code: string) {
  return String.fromCodePoint(...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

/** Studio `country` is free text: resolve an ISO alpha-2 code to a flag + localized name, else show it as typed. */
export function resolveCountry(value: string, locale: string) {
  const code = value.trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(code)) {
    const name = new Intl.DisplayNames([locale], { type: "region" }).of(code);
    return { key: code, flag: flagEmoji(code), name: name ?? code };
  }
  return { key: value.trim().toLowerCase(), flag: "", name: value.trim() };
}

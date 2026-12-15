// Usage: node scripts/text-ratio.mjs [url ...]   (default: http://localhost:3000/fr and /en)
// Prints HTML bytes, visible-text bytes, text/HTML ratio and word count per URL.
const urls = process.argv.slice(2);
if (!urls.length) urls.push("http://localhost:3000/fr", "http://localhost:3000/en");

const entities = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&nbsp;": " " };

function visibleText(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:amp|lt|gt|quot|#x27|#39|nbsp);/g, (m) => entities[m])
    .replace(/\s+/g, " ")
    .trim();
}

for (const url of urls) {
  const res = await fetch(url);
  const html = await res.text();
  const text = visibleText(html);
  const htmlBytes = Buffer.byteLength(html);
  const textBytes = Buffer.byteLength(text);
  const words = text ? text.split(" ").length : 0;
  console.log(
    `${url}  status=${res.status}  html=${htmlBytes}B  text=${textBytes}B  ratio=${((textBytes / htmlBytes) * 100).toFixed(2)}%  words=${words}`,
  );
}

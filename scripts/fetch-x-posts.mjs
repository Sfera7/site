/**
 * Busca o texto público de cada post do X via oEmbed e gera
 * lib/x-posts.generated.json, usado para diferenciar os cards na página /x.
 *
 * Uso: node scripts/fetch-x-posts.mjs
 * O X não permite mais embeds de timeline, mas o oEmbed público de posts
 * individuais continua disponível em publish.twitter.com/oembed.
 */

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const linksPath = path.join(root, "public/data/links.json");
const outputPath = path.join(root, "lib/x-posts.generated.json");

const data = JSON.parse(await readFile(linksPath, "utf8"));
const urls = [
  ...new Set(
    data.accounts
      .filter(
        (account) =>
          /^sfera/i.test(account.projectName) && account.platform === "x",
      )
      .flatMap((account) =>
        account.links
          .filter((link) => link.isPrivate !== true)
          .map((link) => link.url),
      ),
  ),
];

const posts = {};

for (const url of urls) {
  try {
    const response = await fetch(
      `https://publish.twitter.com/oembed?url=${encodeURIComponent(url)}&omit_script=1&lang=pt`,
      { signal: AbortSignal.timeout(15000) },
    );

    if (!response.ok) {
      console.warn(`[oembed] ${response.status} ${url}`);
      continue;
    }

    const json = await response.json();
    const html = json.html ?? "";

    // Remove as tags do blockquote do Twitter para guardar apenas o texto.
    const text = html
      .replace(/<blockquote[^>]*>/i, "")
      .replace(/<\/blockquote>/i, "")
      .replace(/<a[^>]*>/gi, "")
      .replace(/<\/a>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&mdash;.*$/s, "")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&nbsp;/g, " ")
      .replace(/\u200b/g, "")
      .replace(/https:\/\/t\.co\/\w+/g, "")
      .replace(/\s+([#@])/g, " $1")
      .replace(/\s+/g, " ")
      .trim();

    if (text) posts[url] = text;
  } catch (error) {
    console.warn(`[oembed] falhou: ${url}`, error.message);
  }
}

await writeFile(outputPath, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
console.log(`Gerados ${Object.keys(posts).length}/${urls.length} textos em ${outputPath}`);

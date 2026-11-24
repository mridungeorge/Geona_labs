import fs from "node:fs";
import path from "node:path";

export type Post = {
  slug: string;
  title: string;
  summary: string | null;
  date: string | null;
};

const POSTS_DIR = path.join(process.cwd(), "posts");

function parseValue(raw: string): string | boolean | null {
  const v = raw.trim();
  if (v === "" || v === "null" || v === "~") return null;
  if (v === "true") return true;
  if (v === "false") return false;
  const quoted = v.match(/^(["'])(.*)\1$/);
  return quoted ? quoted[2] : v;
}

/** Flat `key: value` frontmatter only; enough for title, summary, date, draft. */
function parseFrontmatter(source: string): Record<string, string | boolean | null> {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data: Record<string, string | boolean | null> = {};
  if (!match) return data;
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx > 0) data[line.slice(0, idx).trim()] = parseValue(line.slice(idx + 1));
  }
  return data;
}

/** Published posts (draft: false), newest first. Returns [] if posts/ is missing. */
export function getPublishedPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const data = parseFrontmatter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
      return { file, data };
    })
    .filter(({ data }) => data.draft === false && typeof data.title === "string" && data.title)
    .map(({ file, data }) => ({
      slug: file.replace(/\.mdx$/, ""),
      title: data.title as string,
      summary: typeof data.summary === "string" && data.summary ? data.summary : null,
      date: typeof data.date === "string" && data.date ? data.date : null,
    }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

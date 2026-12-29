import { cacheLife } from "next/cache";

/** Star count for a repository, cached for a day. Null when GitHub can't be reached. */
export async function getStars(repo: string): Promise<number | null> {
  "use cache";
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    const data: unknown = await response.json();
    const count = (data as { stargazers_count?: unknown }).stargazers_count;
    cacheLife("days");
    return typeof count === "number" ? count : null;
  } catch {
    cacheLife("hours");
    return null;
  }
}

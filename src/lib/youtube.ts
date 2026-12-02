import { cacheLife } from "next/cache";

export type Video = { id: string; title: string; published: string };

// Latest uploads from a channel's public RSS feed, refreshed every few hours,
// so the page shows new episodes without anyone touching the code.
export async function latestVideos(channelId: string, fallback: Video[]): Promise<Video[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    if (!res.ok) return fallback;
    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
      id: e.match(/<yt:videoId>([^<]+)/)?.[1] ?? "",
      title: decode(e.match(/<title>([^<]+)/)?.[1] ?? ""),
      published: e.match(/<published>([^<]+)/)?.[1] ?? "",
    }));
    const videos = entries.filter((v) => v.id && v.title);
    return videos.length ? videos : fallback;
  } catch {
    return fallback;
  }
}

function decode(s: string) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

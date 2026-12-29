import type { SocialPlatform } from "./types";

export function detectSocialPlatform(url?: string): SocialPlatform {
  if (!url) return "other";
  const lower = url.toLowerCase();
  if (lower.includes("tiktok.com")) return "tiktok";
  if (lower.includes("instagram.com")) return "instagram";
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) return "youtube";
  if (lower.includes("facebook.com") || lower.includes("fb.watch")) return "facebook";
  return "other";
}

export function getSocialPlatformLabel(platform: SocialPlatform): string {
  switch (platform) {
    case "tiktok":
      return "Watch on TikTok";
    case "instagram":
      return "Watch on Instagram";
    case "youtube":
      return "Watch on YouTube";
    case "facebook":
      return "Watch on Facebook";
    default:
      return "Watch Video";
  }
}

export function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
        return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
      }
      const v = parsed.searchParams.get("v");
      return v ? `https://www.youtube.com/embed/${v}?rel=0` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function isValidHttpUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

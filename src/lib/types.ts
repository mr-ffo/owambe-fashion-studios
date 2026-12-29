export type OutfitCategory =
  | "Festive 2027"
  | "Bridal & Wedding"
  | "Aso Ebi & Party"
  | "Office & Executive"
  | "Casual Chic"
  | "Ready-to-Wear";

export type MediaType = "image" | "video";

export type SocialPlatform = "tiktok" | "instagram" | "youtube" | "facebook" | "other";

export interface OutfitItem {
  id: string;
  name: string;
  category: OutfitCategory;
  price?: string;
  description?: string;
  fabric?: string;
  mediaType: MediaType;
  /** Public path (e.g. /images/...) or base64/data URL / object URL persisted in IndexedDB */
  mediaUrl: string;
  /** Optional external social video link (TikTok, Instagram Reel, YouTube Shorts, Facebook) */
  socialVideoUrl?: string;
  featured?: boolean;
  festive?: boolean;
  createdAt: string;
}

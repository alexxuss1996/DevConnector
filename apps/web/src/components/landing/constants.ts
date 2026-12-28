import { LuMessageSquare, LuSearch, LuUser } from "react-icons/lu";

export const HERO_BG = "#2d3037";
export const HERO_FG = "#eef0fa";

export const LANDING_PILLARS = [
  { icon: LuUser, tint: "primary", key: "profile" },
  { icon: LuMessageSquare, tint: "orange", key: "posts" },
  { icon: LuSearch, tint: "teal", key: "discover" },
] as const;

export const COMMUNITY_CHECK_KEYS = [
  "checks.syntax",
  "checks.github",
  "checks.filter",
] as const;

export const COMMUNITY_DISCUSSIONS = [
  {
    initials: "MK",
    name: "Marcus Keller",
    discussionKey: "discussions.first",
    likes: 28,
    replies: 14,
    solved: true,
  },
  {
    initials: "SR",
    name: "Sanya Rao",
    discussionKey: "discussions.second",
    likes: 45,
    replies: 32,
    solved: false,
  },
] as const;

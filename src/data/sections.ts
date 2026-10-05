import { Bell, BookOpen, Headphones, Heart } from "lucide-react";

export const sections = [
  { name: "Library", to: "/islamic-insights", icon: BookOpen },
  { name: "Audio", to: "/audio-library", icon: Headphones },
  { name: "Welfare", to: "/welfare-projects", icon: Heart },
  { name: "Notices", to: "/notices", icon: Bell },
] as const;

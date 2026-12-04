import {
  Award,
  Briefcase,
  Clock,
  Crown,
  Gem,
  Gift,
  Medal,
  PenLine,
  Ribbon,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export const categoryIcons: Record<string, LucideIcon> = {
  trophies: Trophy,
  plaques: Award,
  medals: Medal,
  clocks: Clock,
  tiaras: Crown,
  ribbons: Ribbon,
  pens: PenLine,
  gifts: Gift,
  "desk-sets": Briefcase,
  "crystal-and-fine-awards": Gem,
};

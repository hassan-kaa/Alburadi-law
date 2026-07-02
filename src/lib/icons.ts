import {
  TrendingUp,
  Users,
  Building2,
  Scale,
  Briefcase,
  Lightbulb,
  Gavel,
  FileText,
  Landmark,
  ShieldCheck,
  Goal,
  Eye,
  Award,
  Handshake,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  TrendingUp,
  Users,
  Building2,
  Scale,
  Briefcase,
  Lightbulb,
  Gavel,
  FileText,
  Landmark,
  ShieldCheck,
  Goal,
  Eye,
  Award,
  Handshake,
};

export function resolveIcon(name: string | undefined | null): LucideIcon {
  if (!name) return HelpCircle;
  return ICON_MAP[name] ?? HelpCircle;
}

import {
  Briefcase,
  ClipboardList,
  Crown,
  Flame,
  Gem,
  Home,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export function getServiceIcon(title: string): LucideIcon {
  const value = title.toLowerCase();
  if (value.includes("wedding")) return Gem;
  if (value.includes("mehndi")) return Sparkles;
  if (value.includes("corporate")) return Briefcase;
  if (value.includes("private")) return Home;
  if (value.includes("bbq") || value.includes("tandoor")) return Flame;
  if (value.includes("pakistani")) return Crown;
  if (value.includes("continental") || value.includes("chinese"))
    return UtensilsCrossed;
  if (value.includes("menu")) return ClipboardList;
  return UtensilsCrossed;
}

export function ServiceIcon({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  const Icon = getServiceIcon(title);
  return <Icon className={className} aria-hidden="true" />;
}

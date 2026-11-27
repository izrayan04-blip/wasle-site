import {
  Activity,
  BookOpen,
  CalendarCheck,
  Clock,
  Coins,
  CreditCard,
  Download,
  Gem,
  Globe,
  ImageIcon,
  LayoutDashboard,
  MessageCircle,
  QrCode,
  Server,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIcon } from "@/content/showroom";
import type { StoreIcon } from "@/content/store";

export const featureIcons: Record<FeatureIcon, LucideIcon> = {
  calendar: CalendarCheck,
  dashboard: LayoutDashboard,
  qr: QrCode,
  bag: ShoppingBag,
  image: ImageIcon,
  clock: Clock,
  card: CreditCard,
  activity: Activity,
  gem: Gem,
  coins: Coins,
  book: BookOpen,
};

export const storeIcons: Record<StoreIcon, LucideIcon> = {
  globe: Globe,
  download: Download,
  server: Server,
  message: MessageCircle,
};

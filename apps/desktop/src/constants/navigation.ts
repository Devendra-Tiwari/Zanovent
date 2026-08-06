import { Home, MessageSquare, Brain, Zap, Bot, ToyBrick } from "lucide-react";
import { NavItem } from "../types";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "memory", label: "Memory", icon: Brain },
  { id: "automations", label: "Automations", icon: Zap },
  { id: "models", label: "Models", icon: Bot },
  { id: "plugins", label: "Plugins", icon: ToyBrick },
];
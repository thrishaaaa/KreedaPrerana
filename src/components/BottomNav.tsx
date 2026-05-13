
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Timer, Trophy, BrainCircuit, LayoutDashboard, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dash", icon: LayoutDashboard, href: "/" },
  { label: "Athletes", icon: User, href: "/athletes" },
  { label: "Logger", icon: Timer, href: "/logger" },
  { label: "Board", icon: Trophy, href: "/leaderboard" },
  { label: "Success", icon: Sparkles, href: "/success-stories" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bottom-nav-blur border-t border-border flex justify-around items-center h-16 max-w-md mx-auto">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full transition-colors relative",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="h-5 w-5 mb-1" />
            <span className="text-[10px] font-medium font-headline uppercase tracking-wider">
              {item.label}
            </span>
            {isActive && <div className="absolute bottom-1 w-1 h-1 rounded-full bg-primary" />}
          </Link>
        );
      })}
    </nav>
  );
}

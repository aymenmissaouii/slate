"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { User } from "@supabase/supabase-js";
import { LayoutDashboard, Users, FileText, Plus } from "lucide-react";

import { cn } from "@//lib/utils";
import { Button } from "@/components/ui/button";
import { UserMenu } from "./user-menu";

interface SidebarProps {
  user: User;
}

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();
  const t = useTranslations("Navigation");

  const navigation = [
    {
      name: t("dashboard"),
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: t("clients"),
      href: "/clients",
      icon: Users,
    },
    {
      name: t("templates"),
      href: "/templates",
      icon: FileText,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-60 border-r bg-background flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <Users className="h-8 w-8" />
          <span className="text-xl font-bold">Slate</span>
        </Link>
      </div>

      {/* New Proposal Button */}
      <div className="p-4">
        <Button asChild className="w-full">
          <Link href="/proposals/new">
            <Plus className="mr-2 h-4 w-4" />
            {t("newProposal")}
          </Link>
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* User Menu */}
      <div className="p-4 border-t">
        <UserMenu user={user} />
      </div>
    </aside>
  );
}

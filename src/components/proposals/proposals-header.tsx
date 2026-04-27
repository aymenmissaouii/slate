"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Plus, Filter, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ProposalsHeader() {
  const t = useTranslations("Proposals");

  return (
    <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0 space-y-1">
        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {t("title")}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          {t("description")}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
        <div className="relative order-2 sm:order-1">
          <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
          <Input
            placeholder={t("searchPlaceholder")}
            className="w-full pl-8 sm:w-[200px] lg:w-[280px]"
          />
        </div>

        <div className="order-1 flex gap-2 sm:order-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-none"
              >
                <Filter className="mr-2 h-4 w-4" />
                <span className="sm:inline">{t("filter")}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px]">
              <DropdownMenuLabel>{t("filterBy")}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t("status.all")}</DropdownMenuItem>
              <DropdownMenuItem>{t("status.draft")}</DropdownMenuItem>
              <DropdownMenuItem>{t("status.sent")}</DropdownMenuItem>
              <DropdownMenuItem>{t("status.viewed")}</DropdownMenuItem>
              <DropdownMenuItem>{t("status.accepted")}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button asChild className="flex-1 sm:flex-none">
            <Link href="/proposals/new">
              <Plus className="mr-2 h-4 w-4" />
              <span className="sm:inline">{t("newProposal")}</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

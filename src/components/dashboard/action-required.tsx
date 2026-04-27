"use client";

import { useTranslations } from "next-intl";
import { AlertCircle } from "lucide-react";
import { api } from "@/lib/trpc/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export function ActionRequired() {
  const t = useTranslations("Dashboard");
  const tProposals = useTranslations("Proposals");

  const { data: viewedProposals, isLoading } =
    api.proposal.getViewedProposals.useQuery();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-orange-500" />
            {t("actionRequired")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground text-center">
            {t("loading")}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-orange-500" />
          {t("actionRequired")}
        </CardTitle>
        <CardDescription>
          {viewedProposals?.length === 0
            ? t("noActionItems")
            : t("viewedProposals", { count: viewedProposals?.length ?? 0 })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {viewedProposals?.length === 0 ? (
          <div className="text-muted-foreground py-8 text-center">
            <p>{t("noActionItems")}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {viewedProposals?.map((proposal) => (
              <div
                key={proposal.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="space-y-1">
                  <p className="font-medium">{proposal.title}</p>
                  <p className="text-muted-foreground text-sm">
                    Client: {proposal.clients?.name || "No client"}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className="border-orange-200 text-orange-600"
                >
                  {tProposals("status.viewed")}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

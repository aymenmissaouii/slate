import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { createClient } from "@//lib/supabase/server";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProposalsList } from "@/components/proposals/proposals-list";
import { ProposalsHeader } from "@/components/proposals/proposals-header";

export default async function ProposalsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const t = await getTranslations("Proposals");

  return (
    <div className="flex flex-1 flex-col space-y-6">
      <ProposalsHeader />

      <div className="space-y-6">
        <Suspense
          fallback={
            <Card>
              <CardHeader>
                <CardTitle>{t("loading")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted h-32 animate-pulse rounded" />
              </CardContent>
            </Card>
          }
        >
          <ProposalsList />
        </Suspense>
      </div>
    </div>
  );
}

import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { createClient } from "@//lib/supabase/server";

import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { ActionRequired } from "@/components/dashboard/action-required";
import { RecentProposals } from "@/components/dashboard/recent-proposals";

// Sample data for the dashboard - you can replace this with real data

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const t = await getTranslations("Dashboard");

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-12">
            <div className="col-span-1 md:col-span-8">
              <ActionRequired />
            </div>
            <div className="col-span-1 md:col-span-4">
              <RecentProposals />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

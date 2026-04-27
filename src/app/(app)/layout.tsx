import { redirect } from "next/navigation";
import { createClient } from "@//lib/supabase/server";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar user={user} variant="inset" />
      <SidebarInset className="relative flex flex-col overflow-hidden bg-white">
        <header className="bg-background/80 absolute top-0 right-0 left-0 z-50 flex h-10 shrink-0 items-center gap-2 border-b backdrop-blur-sm transition-[height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto pt-10 group-has-[[data-collapsible=icon]]/sidebar-wrapper:pt-12">
          <div className="p-4">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

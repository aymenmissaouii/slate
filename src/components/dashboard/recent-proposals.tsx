"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { FileText, Plus } from "lucide-react";
import { api } from "@/lib/trpc/react";
import { formatDistanceToNow } from "date-fns";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEffect } from "react";

export function RecentProposals() {
  const t = useTranslations("Dashboard");
  const tProposals = useTranslations("Proposals");

  const { data: proposals, isLoading } = api.proposal.getAll.useQuery();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "draft":
        return "secondary";
      case "sent":
        return "outline";
      case "viewed":
        return "default";
      case "accepted":
        return "default";
      default:
        return "secondary";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "text-green-600 border-green-200";
      case "viewed":
        return "text-orange-600 border-orange-200";
      case "sent":
        return "text-blue-600 border-blue-200";
      default:
        return "";
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t("recentProposals")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-muted-foreground text-center">Loading...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          {t("recentProposals")}
        </CardTitle>
        <CardDescription>{t("recentProposalsDescription")}</CardDescription>
      </CardHeader>
      <CardContent>
        {proposals?.length === 0 ? (
          <div className="space-y-4 py-8 text-center">
            <p className="text-muted-foreground">{t("createFirstProposal")}</p>
            <Button asChild>
              <Link href="/proposals/new">
                <Plus className="mr-2 h-4 w-4" />
                {t("newProposal")}
              </Link>
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{tProposals("title")}</TableHead>
                <TableHead>{tProposals("client")}</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>{tProposals("created")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {proposals?.slice(0, 5).map((proposal) => (
                <TableRow key={proposal.id}>
                  <TableCell>
                    <Link
                      href={`/proposals/${proposal.id}`}
                      className="font-medium hover:underline"
                    >
                      {proposal.title || tProposals("untitled")}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {proposal.clients?.name || "No client"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={getStatusVariant(proposal.status)}
                      className={getStatusColor(proposal.status)}
                    >
                      {tProposals(`status.${proposal.status}`)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDistanceToNow(new Date(proposal.created_at), {
                      addSuffix: true,
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}

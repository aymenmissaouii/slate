"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  MoreHorizontal,
  FileText,
  Calendar,
  DollarSign,
  Eye,
  Send,
  CheckCircle,
} from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ProposalsList() {
  const t = useTranslations("Proposals");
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
        return "text-green-600 border-green-200 bg-green-50";
      case "viewed":
        return "text-orange-600 border-orange-200 bg-orange-50";
      case "sent":
        return "text-blue-600 border-blue-200 bg-blue-50";
      case "draft":
        return "text-gray-600 border-gray-200 bg-gray-50";
      default:
        return "";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="h-4 w-4" />;
      case "viewed":
        return <Eye className="h-4 w-4" />;
      case "sent":
        return <Send className="h-4 w-4" />;
      case "draft":
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t("allProposals")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-muted h-16 animate-pulse rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!proposals || proposals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {t("allProposals")}
          </CardTitle>
          <CardDescription>{t("allProposalsDescription")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center space-y-4 py-12">
            <div className="bg-muted rounded-full p-6">
              <FileText className="text-muted-foreground h-12 w-12" />
            </div>
            <div className="space-y-2 text-center">
              <h3 className="text-lg font-semibold">{t("noProposals")}</h3>
              <p className="text-muted-foreground max-w-sm">
                {t("noProposalsDescription")}
              </p>
            </div>
            <Button asChild>
              <Link href="/proposals/new">
                <FileText className="mr-2 h-4 w-4" />
                {t("createFirst")}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          {t("allProposals")}
        </CardTitle>
        <CardDescription>
          {t("proposalsCount", { count: proposals.length })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40%]">{t("title")}</TableHead>
              <TableHead>{t("client")}</TableHead>
              <TableHead>{t("statusTitle")}</TableHead>
              <TableHead>{t("amount")}</TableHead>
              <TableHead>{t("created")}</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {proposals.map((proposal) => (
              <TableRow key={proposal.id} className="group">
                <TableCell>
                  <div className="space-y-1">
                    <Link
                      href={`/proposals/${proposal.id}`}
                      className="line-clamp-1 font-medium hover:underline"
                    >
                      {proposal.title || t("untitled")}
                    </Link>
                    <div className="text-muted-foreground flex items-center gap-2 text-xs">
                      <Calendar className="h-3 w-3" />
                      {formatDistanceToNow(new Date(proposal.created_at), {
                        addSuffix: true,
                      })}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src="" />
                      <AvatarFallback className="text-xs">
                        {proposal.clients?.name?.charAt(0) || "?"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">
                      {proposal.clients?.name || t("noClient")}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusVariant(proposal.status)}
                    className={`flex w-fit items-center gap-1 ${getStatusColor(proposal.status)}`}
                  >
                    {getStatusIcon(proposal.status)}
                    {t(`status.${proposal.status}`)}
                  </Badge>
                </TableCell>
                <TableCell>
                  {proposal.amount ? (
                    <div className="flex items-center gap-1 text-sm font-medium">
                      <DollarSign className="h-4 w-4" />
                      {proposal.amount.toLocaleString()}
                    </div>
                  ) : (
                    <span className="text-muted-foreground text-sm">-</span>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {new Date(proposal.created_at).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{t("actions")}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href={`/proposals/${proposal.id}`}>
                          {t("view")}
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/proposals/${proposal.id}/edit`}>
                          {t("edit")}
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        {t("delete")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

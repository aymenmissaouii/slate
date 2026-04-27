"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { api } from "@//lib/trpc/react";
import { Eye, Send, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProposalEditor } from "@/components/proposal-editor";

export default function ProposalEditorPage() {
  const params = useParams();
  const proposalId = params.id as string;
  const [title, setTitle] = useState("");
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "idle">(
    "idle",
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const t = useTranslations("Proposals");

  const { data: proposal, isLoading } = api.proposal.getById.useQuery({
    id: proposalId,
  });

  const utils = api.useUtils();
  const updateProposal = api.proposal.update.useMutation({
    onSuccess: () => {
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 2000);
      utils.proposal.getById.invalidate({ id: proposalId });
    },
  });

  useEffect(() => {
    if (proposal) {
      setTitle(proposal.title);
    }
  }, [proposal]);

  // Auto-collapse sidebar on mount
  useEffect(() => {
    document.body.setAttribute("data-sidebar", "collapsed");
    return () => {
      document.body.removeAttribute("data-sidebar");
    };
  }, []);

  const handleTitleBlur = () => {
    if (proposal && title !== proposal.title) {
      setSaveStatus("saving");
      updateProposal.mutate({
        id: proposalId,
        title,
      });
    }
  };

  const handleContentAutoSave = useCallback(
    (content: string) => {
      if (!proposal) return;

      setSaveStatus("saving");
      updateProposal.mutate({
        id: proposalId,
        content,
      });
    },
    [proposal, proposalId, updateProposal],
  );

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "accepted":
        return "default";
      case "viewed":
        return "secondary";
      case "sent":
        return "outline";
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
      default:
        return "";
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading proposal...</div>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-destructive">Proposal not found</div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <header className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {saveStatus === "saving" && (
                <div className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />
              )}
              {saveStatus === "saved" && (
                <div className="h-2 w-2 rounded-full bg-green-500" />
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-3 text-xs opacity-60 hover:opacity-100"
            >
              <Eye className="mr-1 h-3 w-3" />
              {t("preview")}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-3 text-xs opacity-60 hover:opacity-100"
            >
              <Send className="mr-1 h-3 w-3" />
              {t("send")}
            </Button>
          </div>
        </div>
      </header>

      {/* Editor */}
      <main className="flex-1 overflow-hidden md:px-8">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleTitleBlur}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              const editor = document.querySelector(".tiptap");
              if (editor) {
                (editor as HTMLElement).focus();
              }
            }
          }}
          className="placeholder:text-muted-foreground/40 mb-6 h-fit border-none bg-transparent px-0 text-[24px] font-bold shadow-none focus-visible:ring-0 md:h-fit md:text-5xl"
          placeholder="Untitled"
        />
        <ProposalEditor
          initialContent={(proposal?.content as string) || ""}
          onAutoSave={handleContentAutoSave}
          placeholder={t("startWriting")}
        />
      </main>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import Paragraph from "@tiptap/extension-paragraph";
import Heading from "@tiptap/extension-heading";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import Blockquote from "@tiptap/extension-blockquote";
import { TiptapToolbar } from "./tiptap-toolbar";
import {
  SlashCommandsExtension,
  getSuggestionItems,
  renderItems,
} from "./slash-commands";
import {
  CallToActionNode,
  PricingTableNode,
  TimelineNode,
  TestimonialNode,
  WarningBoxNode,
  NextStepsNode,
  CounterNode,
} from "./tiptap-custom-nodes";

interface ProposalEditorProps {
  initialContent?: string;
  onAutoSave: (content: string) => void;
  placeholder?: string;
}

export function ProposalEditor({
  initialContent = "",
  onAutoSave,
  placeholder = "Start writing your proposal...",
}: ProposalEditorProps) {
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout>(undefined);

  const editor = useEditor({
    extensions: [
      // Custom Nodes
      CallToActionNode,
      PricingTableNode,
      TimelineNode,
      TestimonialNode,
      WarningBoxNode,
      NextStepsNode,
      CounterNode,

      StarterKit.configure({
        paragraph: false,
        heading: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
        blockquote: false,
        // Disable custom nodes from starter kit if they are redefined
      }),
      Paragraph.extend({
        draggable: true,
      }),
      Heading.extend({
        draggable: true,
      }),
      BulletList.extend({
        draggable: true,
      }),
      OrderedList.extend({
        draggable: true,
      }),
      ListItem.extend({
        draggable: true,
      }),
      Blockquote.extend({
        draggable: true,
      }),

      Placeholder.configure({
        placeholder: "Type / for commands or just start writing...",
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-600 underline cursor-pointer",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "max-w-full h-auto rounded-lg",
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: "border-collapse border border-gray-300 w-full",
        },
      }),
      TableRow,
      TableHeader,
      TableCell,
      SlashCommandsExtension,
    ],
    content: initialContent ? JSON.parse(initialContent) : "",
    editorProps: {
      attributes: {
        class: "prose prose-lg max-w-none focus:outline-none min-h-full py-2",
      },
    },
    onUpdate: ({ editor }) => {
      const content = editor.getJSON();

      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
      autoSaveTimeoutRef.current = setTimeout(() => {
        onAutoSave(JSON.stringify(content));
      }, 1000);
    },
  });

  useEffect(() => {
    if (editor && initialContent) {
      try {
        const content = JSON.parse(initialContent);
        if (JSON.stringify(editor.getJSON()) !== JSON.stringify(content)) {
          editor.commands.setContent(content, false);
        }
      } catch (error) {
        console.error("Error parsing initial content:", error);
        editor.commands.setContent("");
      }
    }
  }, [initialContent, editor]);

  useEffect(() => {
    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, []);

  if (!editor) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading editor...</div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      <TiptapToolbar editor={editor} />
      <div className="flex-1 overflow-auto">
        <EditorContent editor={editor} className="h-full" />
      </div>
    </div>
  );
}

"use client";

import { type Editor, BubbleMenu } from "@tiptap/react";
import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Type,
  Trash2,
} from "lucide-react";

interface TiptapToolbarProps {
  editor: Editor;
}

export function TiptapToolbar({ editor }: TiptapToolbarProps) {
  if (!editor) {
    return null;
  }

  return (
    <BubbleMenu
      editor={editor}
      tippyOptions={{
        duration: 150,
        placement: "top",
        offset: [0, 8],
        animation: "fade",
      }}
      className="flex items-center gap-0.5 rounded-xl border border-gray-200/50 bg-white/95 p-1.5 shadow-xl ring-1 shadow-black/5 ring-black/5 backdrop-blur-sm"
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`h-8 w-8 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("bold")
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        <Bold className="h-3.5 w-3.5" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`h-8 w-8 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("italic")
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        <Italic className="h-3.5 w-3.5" />
      </Button>

      <div className="mx-1.5 h-5 w-px bg-gray-200" />

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`h-8 w-8 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("bulletList")
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        <List className="h-3.5 w-3.5" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`h-8 w-8 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("orderedList")
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        <ListOrdered className="h-3.5 w-3.5" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={`h-8 w-8 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("blockquote")
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        <Quote className="h-3.5 w-3.5" />
      </Button>

      <div className="mx-1.5 h-5 w-px bg-gray-200" />

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().setHeading({ level: 1 }).run()}
        className={`h-8 w-8 rounded-lg text-xs font-semibold transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("heading", { level: 1 })
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        H1
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().setHeading({ level: 2 }).run()}
        className={`h-8 w-8 rounded-lg text-xs font-semibold transition-all duration-200 hover:bg-gray-100 ${
          editor.isActive("heading", { level: 2 })
            ? "bg-blue-100 text-blue-700 shadow-sm"
            : "hover:scale-105"
        }`}
      >
        H2
      </Button>

      <div className="mx-1.5 h-5 w-px bg-gray-200" />

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        className="h-8 w-8 rounded-lg transition-all duration-200 hover:scale-105 hover:bg-gray-100 disabled:opacity-40 disabled:hover:scale-100"
      >
        <Undo className="h-3.5 w-3.5" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        className="h-8 w-8 rounded-lg transition-all duration-200 hover:scale-105 hover:bg-gray-100 disabled:opacity-40 disabled:hover:scale-100"
      >
        <Redo className="h-3.5 w-3.5" />
      </Button>

      <div className="mx-1.5 h-5 w-px bg-gray-200" />

      <Button
        variant="ghost"
        size="sm"
        onClick={() => editor.chain().focus().deleteSelection().run()}
        className="h-8 w-8 rounded-lg text-red-600 transition-all duration-200 hover:scale-105 hover:bg-red-50"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </BubbleMenu>
  );
}

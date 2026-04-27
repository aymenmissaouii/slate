"use client";

import { Extension } from "@tiptap/core";
import { ReactRenderer } from "@tiptap/react";
import Suggestion, { type SuggestionOptions } from "@tiptap/suggestion";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import tippy from "tippy.js";
import { Button } from "@/components/ui/button";
import {
  Type,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Minus,
  Zap,
  DollarSign,
  Clock,
  Star,
  AlertCircle,
  Target,
  Calculator,
} from "lucide-react";

interface SlashCommandsProps {
  items: Array<{
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    command: (props: { editor: any; range: any }) => void;
    category?: string;
  }>;
  command: (item: any) => void;
}

interface SlashCommandsRef {
  onKeyDown: ({ event }: { event: KeyboardEvent }) => boolean;
}

const SlashCommands = forwardRef<SlashCommandsRef, SlashCommandsProps>(
  (props, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const selectItem = (index: number) => {
      const item = props.items[index];
      if (item) {
        props.command(item);
      }
    };

    useEffect(() => setSelectedIndex(0), [props.items]);

    useImperativeHandle(ref, () => ({
      onKeyDown: ({ event }: { event: KeyboardEvent }) => {
        if (event.key === "ArrowUp") {
          setSelectedIndex(
            (selectedIndex + props.items.length - 1) % props.items.length,
          );
          return true;
        }
        if (event.key === "ArrowDown") {
          setSelectedIndex((selectedIndex + 1) % props.items.length);
          return true;
        }
        if (event.key === "Enter") {
          selectItem(selectedIndex);
          return true;
        }
        return false;
      },
    }));

    const categories = Array.from(
      new Set(props.items.map((item) => item.category || "Basic")),
    );

    return (
      <div className="bg-popover border-border z-50 flex max-h-[25rem] w-80 flex-col overflow-y-auto rounded-xl border shadow-xl backdrop-blur-sm">
        {categories.map((category) => (
          <div key={category}>
            <div className="text-muted-foreground border-border/50 bg-popover/95 sticky top-0 border-b p-2 text-xs font-medium backdrop-blur-sm">
              {category}
            </div>
            <div className="space-y-1 p-2">
              {props.items
                .filter((item) => (item.category || "Basic") === category)
                .map((item, index) => (
                  <button
                    key={item.title}
                    className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-all duration-150 ${
                      props.items.indexOf(item) === selectedIndex
                        ? "bg-accent/80 shadow-sm"
                        : "hover:bg-accent/40"
                    }`}
                    onClick={() => selectItem(props.items.indexOf(item))}
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-md ${
                        props.items.indexOf(item) === selectedIndex
                          ? "bg-primary/10"
                          : "bg-muted/50"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-foreground text-sm font-medium">
                        {item.title}
                      </div>
                      <div className="text-muted-foreground truncate text-xs">
                        {item.description}
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
);

SlashCommands.displayName = "SlashCommands";

export const getSuggestionItems = ({ query }: { query: string }) => {
  const items = [
    // Basic blocks
    {
      title: "Text",
      description: "Start writing with plain text",
      icon: Type,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).setParagraph().run();
      },
    },
    {
      title: "Heading 1",
      description: "Big section heading",
      icon: Heading1,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .setHeading({ level: 1 })
          .run();
      },
    },
    {
      title: "Heading 2",
      description: "Medium section heading",
      icon: Heading2,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .setHeading({ level: 2 })
          .run();
      },
    },
    {
      title: "Bullet List",
      description: "Create a simple bullet list",
      icon: List,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleBulletList().run();
      },
    },
    {
      title: "Numbered List",
      description: "Create a numbered list",
      icon: ListOrdered,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleOrderedList().run();
      },
    },
    {
      title: "Quote",
      description: "Capture a quote",
      icon: Quote,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).toggleBlockquote().run();
      },
    },
    {
      title: "Divider",
      description: "Visually divide blocks",
      icon: Minus,
      category: "Basic",
      command: ({ editor, range }: any) => {
        editor.chain().focus().deleteRange(range).setHorizontalRule().run();
      },
    },
    // Proposal Components
    {
      title: "Call to Action",
      description: "Add a compelling CTA section",
      icon: Zap,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "callToAction",
            content: [
              {
                type: "heading",
                attrs: { level: 3 },
                content: [{ type: "text", text: "Ready to Get Started?" }],
              },
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "Contact us to move forward." },
                ],
              },
            ],
          })
          .run();
      },
    },
    {
      title: "Pricing Table",
      description: "Display pricing options",
      icon: DollarSign,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "pricingTable",
            content: [
              {
                type: "heading",
                attrs: { level: 3 },
                content: [{ type: "text", text: "Investment" }],
              },
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "$X,XXX", marks: [{ type: "bold" }] },
                ],
              },
              {
                type: "bulletList",
                content: [
                  {
                    type: "listItem",
                    content: [
                      {
                        type: "paragraph",
                        content: [{ type: "text", text: "Service 1" }],
                      },
                    ],
                  },
                  {
                    type: "listItem",
                    content: [
                      {
                        type: "paragraph",
                        content: [{ type: "text", text: "Service 2" }],
                      },
                    ],
                  },
                ],
              },
            ],
          })
          .run();
      },
    },
    {
      title: "Timeline",
      description: "Project timeline and milestones",
      icon: Clock,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "timeline",
            content: [
              {
                type: "heading",
                attrs: { level: 3 },
                content: [{ type: "text", text: "Project Timeline" }],
              },
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    text: "Phase 1: Discovery",
                    marks: [{ type: "bold" }],
                  },
                ],
              },
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "Details about the discovery phase." },
                ],
              },
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    text: "Phase 2: Execution",
                    marks: [{ type: "bold" }],
                  },
                ],
              },
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "Details about the execution phase." },
                ],
              },
            ],
          })
          .run();
      },
    },
    {
      title: "Testimonial",
      description: "Add client testimonial",
      icon: Star,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "testimonial",
            content: [
              {
                type: "heading",
                attrs: { level: 4 },
                content: [{ type: "text", text: "★★★★★" }],
              },
              {
                type: "blockquote",
                content: [
                  {
                    type: "paragraph",
                    content: [
                      {
                        type: "text",
                        text: "A glowing review from a happy client.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "paragraph",
                content: [{ type: "text", text: "— Client Name" }],
              },
            ],
          })
          .run();
      },
    },
    {
      title: "Warning Box",
      description: "Important notice or warning",
      icon: AlertCircle,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "warningBox",
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    text: "Important Notice:",
                    marks: [{ type: "bold" }],
                  },
                ],
              },
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "Please read this carefully." },
                ],
              },
            ],
          })
          .run();
      },
    },
    {
      title: "Next Steps",
      description: "Clear action items",
      icon: Target,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "nextSteps",
            content: [
              {
                type: "heading",
                attrs: { level: 3 },
                content: [{ type: "text", text: "Next Steps" }],
              },
              {
                type: "orderedList",
                content: [
                  {
                    type: "listItem",
                    content: [
                      {
                        type: "paragraph",
                        content: [
                          { type: "text", text: "Review and approve." },
                        ],
                      },
                    ],
                  },
                  {
                    type: "listItem",
                    content: [
                      {
                        type: "paragraph",
                        content: [
                          { type: "text", text: "Sign the agreement." },
                        ],
                      },
                    ],
                  },
                  {
                    type: "listItem",
                    content: [
                      {
                        type: "paragraph",
                        content: [{ type: "text", text: "Project kickoff." }],
                      },
                    ],
                  },
                ],
              },
            ],
          })
          .run();
      },
    },
    {
      title: "Counter",
      description: "A stateful React component.",
      icon: Calculator,
      category: "Proposal Components",
      command: ({ editor, range }: any) => {
        editor
          .chain()
          .focus()
          .deleteRange(range)
          .insertContent({
            type: "counter",
          })
          .run();
      },
    },
  ].filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));

  return items;
};

export const renderItems = () => {
  let component: ReactRenderer<SlashCommandsRef>;
  let popup: any;

  return {
    onStart: (props: any) => {
      component = new ReactRenderer(SlashCommands, {
        props,
        editor: props.editor,
      });

      popup = tippy("body", {
        getReferenceClientRect: props.clientRect,
        appendTo: () => document.body,
        content: component.element,
        showOnCreate: true,
        interactive: true,
        trigger: "manual",
        placement: "bottom-start",
      });
    },
    onUpdate(props: any) {
      component.updateProps(props);
      popup[0].setProps({
        getReferenceClientRect: props.clientRect,
      });
    },
    onKeyDown(props: any) {
      if (props.event.key === "Escape") {
        popup[0].hide();
        return true;
      }
      return component.ref?.onKeyDown(props) || false;
    },
    onExit() {
      popup[0].destroy();
      component.destroy();
    },
  };
};

export const SlashCommandsExtension = Extension.create<{
  suggestion: Omit<SuggestionOptions, "editor">;
}>({
  name: "slashCommands",
  addOptions() {
    return {
      suggestion: {
        char: "/",
        command: ({ editor, range, props }: any) => {
          props.command({ editor, range });
        },
        items: getSuggestionItems,
        render: renderItems,
      },
    };
  },
  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
      }),
    ];
  },
});

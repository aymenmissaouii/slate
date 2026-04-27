"use client";

import { Node, mergeAttributes } from "@tiptap/core";
import {
  NodeViewWrapper,
  NodeViewContent,
  ReactNodeViewRenderer,
  type NodeViewProps,
} from "@tiptap/react";
import React from "react";
import {
  Users,
  Star,
  AlertCircle,
  Target,
  Clock,
  DollarSign,
  Zap,
} from "lucide-react";

// --- Generic Component Wrapper ---
const ComponentWrapper = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) => (
  <NodeViewWrapper
    className={`prose-p:my-1 prose-headings:my-2 my-6 rounded-xl border p-6 ${className}`}
  >
    <div className="prose max-w-none">{children}</div>
  </NodeViewWrapper>
);

// --- Call to Action ---
const CallToActionComponent = () => (
  <ComponentWrapper className="prose-invert bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
    <NodeViewContent />
  </ComponentWrapper>
);
export const CallToActionNode = Node.create({
  name: "callToAction",
  group: "block",
  content: "heading paragraph+",
  parseHTML: () => [{ tag: 'div[data-type="call-to-action"]' }],
  renderHTML: ({ HTMLAttributes }) => [
    "div",
    mergeAttributes(HTMLAttributes, { "data-type": "call-to-action" }),
    0,
  ],
  addNodeView: () => ReactNodeViewRenderer(CallToActionComponent),
});

// --- Pricing Table ---
const PricingTableComponent = () => (
  <ComponentWrapper className="border-2 border-gray-200 bg-gray-50/80">
    <NodeViewContent />
  </ComponentWrapper>
);
export const PricingTableNode = Node.create({
  name: "pricingTable",
  group: "block",
  content: "heading paragraph bulletList",
  parseHTML: () => [{ tag: 'div[data-type="pricing-table"]' }],
  renderHTML: ({ HTMLAttributes }) => [
    "div",
    mergeAttributes(HTMLAttributes, { "data-type": "pricing-table" }),
    0,
  ],
  addNodeView: () => ReactNodeViewRenderer(PricingTableComponent),
});

// --- Timeline ---
const TimelineComponent = () => (
  <ComponentWrapper className="border-l-4 border-blue-500 bg-blue-50/50">
    <NodeViewContent />
  </ComponentWrapper>
);
export const TimelineNode = Node.create({
  name: "timeline",
  group: "block",
  content: "heading (paragraph{2})+",
  parseHTML: () => [{ tag: 'div[data-type="timeline"]' }],
  renderHTML: ({ HTMLAttributes }) => [
    "div",
    mergeAttributes(HTMLAttributes, { "data-type": "timeline" }),
    0,
  ],
  addNodeView: () => ReactNodeViewRenderer(TimelineComponent),
});

// --- Testimonial ---
const TestimonialComponent = () => (
  <ComponentWrapper className="border-l-4 border-amber-500 bg-amber-50/50">
    <NodeViewContent />
  </ComponentWrapper>
);
export const TestimonialNode = Node.create({
  name: "testimonial",
  group: "block",
  content: "heading blockquote paragraph",
  parseHTML: () => [{ tag: 'div[data-type="testimonial"]' }],
  renderHTML: ({ HTMLAttributes }) => [
    "div",
    mergeAttributes(HTMLAttributes, { "data-type": "testimonial" }),
    0,
  ],
  addNodeView: () => ReactNodeViewRenderer(TestimonialComponent),
});

// --- Warning Box ---
const WarningBoxComponent = () => (
  <ComponentWrapper className="border-l-4 border-red-500 bg-red-50/50">
    <NodeViewContent />
  </ComponentWrapper>
);
export const WarningBoxNode = Node.create({
  name: "warningBox",
  group: "block",
  content: "paragraph+",
  parseHTML: () => [{ tag: 'div[data-type="warning-box"]' }],
  renderHTML: ({ HTMLAttributes }) => [
    "div",
    mergeAttributes(HTMLAttributes, { "data-type": "warning-box" }),
    0,
  ],
  addNodeView: () => ReactNodeViewRenderer(WarningBoxComponent),
});

// --- Next Steps ---
const NextStepsComponent = () => (
  <ComponentWrapper className="border-2 border-dashed border-green-500 bg-green-50/50">
    <NodeViewContent />
  </ComponentWrapper>
);
export const NextStepsNode = Node.create({
  name: "nextSteps",
  group: "block",
  content: "heading orderedList",
  parseHTML: () => [{ tag: 'div[data-type="next-steps"]' }],
  renderHTML: ({ HTMLAttributes }) => [
    "div",
    mergeAttributes(HTMLAttributes, { "data-type": "next-steps" }),
    0,
  ],
  addNodeView: () => ReactNodeViewRenderer(NextStepsComponent),
});

// --- Counter Component ---
const CounterComponent = ({
  node: { attrs },
  updateAttributes,
}: NodeViewProps) => {
  return (
    <NodeViewWrapper className="my-4">
      <div className="bg-muted flex items-center gap-4 rounded-lg border p-3">
        <div className="prose">
          <p className="text-muted-foreground my-0 font-medium">
            React Counter Example:
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateAttributes({ count: attrs.count - 1 })}
            className="bg-background hover:bg-secondary flex h-7 w-7 items-center justify-center rounded-md shadow-sm transition-colors"
          >
            -
          </button>
          <span className="w-10 text-center font-mono text-lg font-bold">
            {attrs.count}
          </span>
          <button
            type="button"
            onClick={() => updateAttributes({ count: attrs.count + 1 })}
            className="bg-background hover:bg-secondary flex h-7 w-7 items-center justify-center rounded-md shadow-sm transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </NodeViewWrapper>
  );
};

export const CounterNode = Node.create({
  name: "counter",
  group: "block",
  atom: true,

  addAttributes() {
    return {
      count: {
        default: 0,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="counter"]',
        getAttrs: (element) => ({
          count: parseInt(element.getAttribute("data-count") || "0", 10),
        }),
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "counter",
        "data-count": HTMLAttributes.count,
      }),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(CounterComponent);
  },
});

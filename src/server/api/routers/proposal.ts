import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const proposalRouter = createTRPCRouter({
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("proposals")
      .select(
        `
        *,
        clients(name)
      `,
      )
      .eq("author_id", ctx.user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  }),

  getById: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("proposals")
        .select(
          `
          *,
          clients(name, email)
        `,
        )
        .eq("id", input.id)
        .eq("author_id", ctx.user.id)
        .single();

      if (error) throw error;
      return data;
    }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1),
        clientId: z.string().uuid().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("proposals")
        .insert({
          title: input.title,
          client_id: input.clientId,
          author_id: ctx.user.id,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string().uuid(),
        title: z.string().optional(),
        content: z.any().optional(),
        status: z.enum(["draft", "sent", "viewed", "accepted"]).optional(),
        amount: z.number().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...updates } = input;

      const { data, error } = await ctx.supabase
        .from("proposals")
        .update(updates)
        .eq("id", id)
        .eq("author_id", ctx.user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    }),

  getViewedProposals: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("proposals")
      .select(
        `
        *,
        clients(name)
      `,
      )
      .eq("author_id", ctx.user.id)
      .eq("status", "viewed")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
  }),
});

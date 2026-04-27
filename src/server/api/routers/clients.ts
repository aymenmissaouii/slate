import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const clientsRouter = createTRPCRouter({
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("clients")
      .select("*")
      .eq("owner_id", ctx.user.id)
      .order("name");

    if (error) throw error;
    return data;
  }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("clients")
        .insert({
          name: input.name,
          email: input.email,
          owner_id: ctx.user.id,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    }),
});

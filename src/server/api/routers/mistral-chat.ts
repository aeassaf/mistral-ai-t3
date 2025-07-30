import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { tools } from "~/server/utils/mistral.utils";

const messageSchema = z.object({
  content: z.string(),
  role: z.enum(["system", "user", "assistant", "tool"]),
});

const responseFormatSchema = z.object({
  type: z.literal("text"),
  json_schema: z.object({
    name: z.string(),
    schema: z.record(z.union([z.boolean(), z.string()])), // flexible schema values
    description: z.string(),
    strict: z.boolean(),
  }),
});

const toolFunctionSchema = z.object({
  name: z.string(),
  parameters: z.record(z.union([z.string(), z.number()])),
  description: z.string(),
  strict: z.boolean(),
});

const toolSchema = z.object({
  function: toolFunctionSchema,
  type: z.literal("function"),
});

const toolChoiceSchema = z.union([
  z.literal("none"),
  z.literal("auto"),
  z.object({
    function: z.object({
      name: z.string(),
    }),
    type: z.literal("function"),
  }),
]);

const predictionSchema = z.object({
  type: z.literal("content"),
  content: z.string(),
});

const mistralRequestSchema = z.object({
  model: z.string(),

  temperature: z.number().min(0).max(2).nullable().optional(),
  top_p: z.number().min(0).max(1).default(1),
  max_tokens: z.number().int().positive().nullable().optional(),

  stream: z.boolean().default(false),

  stop: z.union([z.string(), z.array(z.string())]).optional(),

  random_seed: z.number().int().nullable().optional(),

  messages: z.array(messageSchema),

  response_format: responseFormatSchema.optional(),

  tools: z.array(toolSchema).optional().nullable(),

  tool_choice: toolChoiceSchema.optional(),

  presence_penalty: z.number().min(-2).max(2).default(0),
  frequency_penalty: z.number().min(-2).max(2).default(0),

  n: z.number().int().positive().nullable().optional(),

  prediction: predictionSchema.default({ type: "content", content: "" }),

  parallel_tool_calls: z.boolean().default(true),

  prompt_mode: z.union([z.literal("reasoning"), z.null()]).optional(),

  safe_prompt: z.boolean().default(false),
});

export const mistralChatRouter = createTRPCRouter({
  submitChat: publicProcedure
    .input(mistralRequestSchema)
    .mutation(async ({ ctx, input }) => {
      return ctx.mistral.chat.complete({ ...input, tools, toolChoice: "any" });
    }),
});

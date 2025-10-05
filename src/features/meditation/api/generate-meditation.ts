import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const MeditationGenerationInputSchema = z.object({
  phase: z.string().min(1),
  moodContext: z.string().min(1),
  duration: z.number().positive(),
});

const UsageSchema = z
  .object({
    inputTokens: z.number().optional(),
    outputTokens: z.number().optional(),
    totalTokens: z.number().optional(),
  })
  .partial()
  .nullable()
  .optional();

export const MeditationScriptSchema = z.object({
  id: z.string().uuid(),
  model: z.string().min(1),
  script: z.string().min(1),
  summary: z.string().min(1),
  breathingCues: z.array(z.string().min(1)).min(1),
  affirmations: z.array(z.string().min(1)).min(1),
  tone: z.enum(["gentle", "grounded", "uplifting"]),
  pacing: z.enum(["slow", "steady", "flowing"]),
  usage: UsageSchema,
});

const MeditationGenerationErrorSchema = z.object({
  id: z.string().uuid(),
  error: z.string().min(1),
  fallbackScript: z.string().min(1),
});

export class MeditationGenerationError extends Error {
  constructor(message: string, readonly fallbackScript?: string) {
    super(message);
    this.name = "MeditationGenerationError";
  }
}

export type MeditationGenerationInput = z.infer<
  typeof MeditationGenerationInputSchema
>;
export type MeditationScript = z.infer<typeof MeditationScriptSchema>;

export async function generateMeditation(
  input: MeditationGenerationInput,
): Promise<MeditationScript> {
  const payload = MeditationGenerationInputSchema.parse(input);

  const { data, error } = await supabase.functions.invoke(
    "generate-meditation",
    {
      body: payload,
    },
  );

  if (error) {
    throw new Error(error.message);
  }

  const parsedSuccess = MeditationScriptSchema.safeParse(data);
  if (parsedSuccess.success) {
    return parsedSuccess.data;
  }

  const parsedError = MeditationGenerationErrorSchema.safeParse(data);
  if (parsedError.success) {
    throw new MeditationGenerationError(
      parsedError.data.error,
      parsedError.data.fallbackScript,
    );
  }

  throw new MeditationGenerationError(
    "Unable to parse meditation script response",
  );
}

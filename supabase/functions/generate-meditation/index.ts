import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { generateObject } from "npm:ai@5.0.0";
import { openai } from "npm:@ai-sdk/openai@2.0.0";
import { z } from "npm:zod@3.25.6";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const requestSchema = z.object({
  phase: z.string().min(1),
  moodContext: z.string().optional().default("neutral"),
  duration: z.number().positive(),
});

const meditationScriptSchema = z.object({
  script: z.string().min(1),
  summary: z.string().min(1),
  breathingCues: z.array(z.string().min(1)).min(1).max(5),
  affirmations: z.array(z.string().min(1)).min(1).max(5),
  tone: z.enum(["gentle", "grounded", "uplifting"]),
  pacing: z.enum(["slow", "steady", "flowing"]),
});

const MODEL_CANDIDATES = ["gpt-5-mini", "gpt-5"]; // fail over to larger model when needed

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const requestId = crypto.randomUUID();

  try {
    const payload = requestSchema.parse(await req.json());
    const apiKey = Deno.env.get("OPENAI_API_KEY");

    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not configured");
    }

    const openaiClient = openai({ apiKey });

    const result = await generateWithFallback(openaiClient, payload);

    return new Response(
      JSON.stringify({
        id: requestId,
        ...result,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
          "X-OpenAI-Model": result.model,
        },
      },
    );
  } catch (error) {
    console.error("Error generating meditation", error);

    return new Response(
      JSON.stringify({
        id: requestId,
        error: error instanceof Error ? error.message : "Unknown error",
        fallbackScript: fallbackCopy,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});

const fallbackCopy = "Welcome to this moment of care. Allow your breath to soften as we begin together.";

async function generateWithFallback(
  openaiClient: ReturnType<typeof openai>,
  payload: z.infer<typeof requestSchema>,
) {
  let lastError: unknown = null;

  for (const model of MODEL_CANDIDATES) {
    try {
      const response = await generateObject({
        model: openaiClient(model),
        schema: meditationScriptSchema,
        temperature: 0.7,
        maxOutputTokens: 1200,
        system: "You are Tomo, a compassionate AI meditation guide. You craft emotionally intelligent meditations that blend somatic awareness, gentle neuroscience, and affirmations. Keep responses calm, lyrical, and supportive.",
        prompt: buildPrompt(payload),
      });

      return {
        model,
        script: response.object.script.trim(),
        summary: response.object.summary.trim(),
        breathingCues: response.object.breathingCues.map((cue) => cue.trim()),
        affirmations: response.object.affirmations.map((line) => line.trim()),
        tone: response.object.tone,
        pacing: response.object.pacing,
        usage: response.response.usage ?? null,
      };
    } catch (error) {
      lastError = error;
      console.warn(`Model ${model} failed`, error);
    }
  }

  throw lastError instanceof Error ? lastError : new Error("All models failed");
}

function buildPrompt({ phase, moodContext, duration }: z.infer<typeof requestSchema>) {
  const minutes = Math.max(1, Math.round(duration / 60));
  return `
Phase: ${phase}
Duration: ${minutes} minutes
Mood context: ${moodContext}

Craft a ${minutes}-minute meditation script for the ${phase} phase that:
- Welcomes the listener and validates their emotional landscape.
- Introduces somatic check-ins every minute.
- Includes at least one gentle breathing cue per minute.
- Finishes with an integration prompt and invitation to journal.

Return structured JSON following the schema with lyrical but concise copy.
  `;
}

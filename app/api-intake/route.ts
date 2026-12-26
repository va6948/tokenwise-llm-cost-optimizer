
import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import {
  reserveGroqBudget,
  settleGroqBudget,
  releaseGroqBudget,
} from "@/lib/groq-budget";

export async function POST(request: Request) {
  let reservation: Awaited<
    ReturnType<typeof reserveGroqBudget>
  > = null;
  let budgetSettled = false;
  let groqRequestCompleted = false;

  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key is not configured." },
        { status: 500 }
      );
    }

    const { description } = await request.json();

    if (
      typeof description !== "string" ||
      description.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "Please enter a workload description." },
        { status: 400 }
      );
    }

    if (description.length > 2000) {
      return NextResponse.json(
        { error: "Description must be under 2000 characters." },
        { status: 400 }
      );
    }
    const systemPrompt = `
You extract AI API workload information.

Read the user's description and return JSON only.

Use exactly these three keys:
{
  "requests": number,
  "inputTokens": number,
  "outputTokens": number
}

Rules:
- Extract monthly API requests.
- Extract input tokens per request.
- Extract output tokens per request.
- Convert values like 10k into 10000.
- Do not invent missing values.
- If a value is missing, return null for that field.
- Return numbers, not strings.
`;

reservation = await reserveGroqBudget(
  systemPrompt,
  description,
  200
);

if (!reservation) {
  return NextResponse.json(
    { error: "The daily AI processing budget has been reached. Please try again tomorrow." },
    { status: 429 }
  );
}

    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
  {
    role: "system",
    content: systemPrompt,
  },
  {
    role: "user",
    content: description,
  },
],
response_format: { type: "json_object" },
temperature: 0,
max_completion_tokens: 200,
});
groqRequestCompleted = true;
if (
  !completion.usage ||
  typeof completion.usage.prompt_tokens !== "number" ||
  typeof completion.usage.completion_tokens !== "number"
) {
  throw new Error("Groq usage information is unavailable.");
}

await settleGroqBudget(
  reservation!,
  completion.usage.prompt_tokens,
  completion.usage.completion_tokens
);

budgetSettled = true;

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("Empty response from Groq.");
    }

    const parsed = JSON.parse(content) as Record<string, unknown>;

    const requests = Number(parsed.requests);
    const inputTokens = Number(parsed.inputTokens);
    const outputTokens = Number(parsed.outputTokens);

    if (
      !Number.isSafeInteger(requests) ||
      !Number.isSafeInteger(inputTokens) ||
      !Number.isSafeInteger(outputTokens) ||
      requests <= 0 ||
      inputTokens < 0 ||
      outputTokens < 0
    ) {
      return NextResponse.json(
        {
          error:
            "Please include valid monthly requests, input tokens, and output tokens."
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      workload: {
        requests,
        inputTokens,
        outputTokens,
      },
    });

  } catch (error) {
    console.error("Groq intake error:", error);
    if (reservation && !budgetSettled && !groqRequestCompleted) {
  try {
    await releaseGroqBudget(reservation);
  } catch (releaseError) {
    console.error("Budget release error:", releaseError);
  }
}

    return NextResponse.json(
      { error: "Unable to process your description. Please try again." },
      { status: 500 }
    );
  }
}


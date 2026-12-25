
import { NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(request: Request) {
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

    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: `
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
`
        },
        {
          role: "user",
          content: description
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0,
      max_completion_tokens: 200,
    });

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

    return NextResponse.json(
      { error: "Unable to process your description. Please try again." },
      { status: 500 }
    );
  }
}


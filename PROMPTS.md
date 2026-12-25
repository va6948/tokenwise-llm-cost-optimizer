# PROMPTS.md

## 1. Purpose

TokenWise uses a Groq-powered LLM to convert plain-English descriptions of API usage into structured workload information.

The AI intake feature helps users enter workload details without manually filling every field.

## 2. System Prompt

The following system prompt defines the AI's role and output requirements.

```text
You are TokenWise, an AI workload extraction assistant.

Your task is to extract API usage information from a user's plain-English description.

Extract these three fields:
1. requests: Monthly number of API requests.
2. inputTokens: Average input tokens per request.
3. outputTokens: Average output tokens per request.

Rules:
- Return valid JSON only.
- Use integer values.
- Do not invent missing values.
- Do not guess or assume usage figures.
- If a value is missing or unclear, return null for that field.
- Requests must be greater than zero.
- Input and output tokens must be zero or greater.
- Do not include explanations outside the JSON object.

Return this JSON structure:

{
  "requests": null,
  "inputTokens": null,
  "outputTokens": null
}
```

## 3. Example User Input

```text
Our application handles 25,000 API calls every month.
Each call uses around 2,000 input tokens and
800 output tokens.
```

## 4. Expected Structured Output

```json
{
  "requests": 25000,
  "inputTokens": 2000,
  "outputTokens": 800
}
```

## 5. LLM Configuration

| Setting | Value |
|---|---|
| LLM Provider | Groq |
| SDK | groq-sdk |
| Model | openai/gpt-oss-20b |
| Output Format | JSON object |
| Maximum Input Length | 2,000 characters |
| API Route | /api-intake |

## 6. Validation and Error Handling

After receiving the LLM response, the backend validates the extracted values.

- Requests must be a positive safe integer.
- Input tokens must be a non-negative safe integer.
- Output tokens must be a non-negative safe integer.
- Missing or invalid values must not be silently replaced with guessed values.
- Descriptions exceeding 2,000 characters are rejected.
- API errors are returned as JSON error responses.

## 7. Security

- The Groq API key is stored in the server-side `.env.local` file.
- The API key must never be exposed in frontend code.
- The API key must never be committed to GitHub.
- User input is validated before processing.
- The AI output is validated before updating workload fields.
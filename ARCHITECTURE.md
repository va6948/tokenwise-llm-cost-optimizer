
# TokenWise – System Architecture

## 1. Overview

TokenWise is a Next.js-based LLM Cost Optimizer that helps users estimate and reduce AI API expenses.

The application uses a frontend interface, backend API routes, a deterministic cost calculation engine, configured pricing data, and Groq AI for natural-language workload extraction.

## 2. Architecture Diagram

```text
             USER
               |
               v
       TOKENWISE FRONTEND
          (Next.js)
               |
       +-------+-------+
       |               |
       v               v
  Manual Input    Plain-English Input
       |               |
       |               v
       |           Groq API
       |               |
       |               v
       |       Structured Workload
       |               |
       +-------+-------+
               |
               v
        WORKLOAD DATA
               |
               v
        COST CALCULATION API
               |
               v
       DETERMINISTIC ENGINE
               |
       +-------+-------+
       |       |       |
       v       v       v
     Model   Caching  Batch
    Routing  Savings  Savings
       |       |       |
       +-------+-------+
               |
               v
        COST ANALYSIS
               |
       +-------+-------+
       |               |
       v               v
   Results Page     CSV Export
```

## 3. Frontend Layer

The frontend is developed using Next.js, React, TypeScript, and Tailwind CSS.

Main components:

- `app/page.tsx`: Homepage and application introduction.
- `app/workload/page.tsx`: Workload input, results, and CSV export.
- Browser localStorage: Saves workload information locally.

## 4. Backend Layer

The backend uses Next.js API routes.

### Workload Intake API

Location: `app/api-intake/route.ts`

Responsibilities:

- Accept natural-language workload descriptions.
- Send descriptions to Groq AI.
- Extract structured workload information.
- Validate extracted numeric values.
- Return structured JSON.

### Cost Calculation API

Location: `app/api/calculate/route.ts`

Responsibilities:

- Validate workload data.
- Retrieve configured model pricing.
- Calculate current monthly costs.
- Estimate optimization savings.
- Generate model-routing recommendations.
- Return cost analysis results.

## 5. Pricing Data Layer

Location: `app/data/pricing.ts`

Contains configured model information:

- Provider
- Model name
- Model tier
- Input token price
- Output token price
- Cached input price, when available
- Batch discount assumptions
- Pricing source and verification date

## 6. Cost Calculation Engine

The cost engine calculates estimated costs using token usage and configured per-million-token prices.

It estimates:

- Current monthly cost
- Optimized monthly cost
- Caching savings
- Batch-processing savings
- Potential model-routing savings
- Annual savings

Caching and batch savings are calculated on separate portions of eligible usage to avoid double-counting.

## 7. External AI Integration

Groq AI is used for natural-language workload extraction.

The Groq API key is stored in `.env.local` and accessed only by the backend.

## 8. Data Flow

1. User submits workload information.
2. The frontend sends the information to the appropriate API.
3. Groq extracts structured information when natural-language input is used.
4. The backend validates workload values.
5. The deterministic engine calculates costs.
6. The frontend displays the results.
7. The user can export a CSV report.

## 9. Security Considerations

- API keys are stored in environment variables.
- Secrets must not be committed to GitHub.
- Workload descriptions have a maximum length.
- Workload input values are validated.
- Cost calculations are performed on the server.

## 10. Future Enhancements

- Shareable result URLs.
- User authentication.
- Database-backed workload storage.
- Automated pricing updates.
- More advanced workload-intake validation.
- Automated testing and deployment.

# TokenWise – LLM Cost Optimizer

TokenWise is a web application that helps users estimate and optimize their monthly Large Language Model (LLM) API costs.

Users can enter their AI workload details manually or describe them in plain English. The application analyzes estimated costs and provides model-routing, caching, and batch-processing recommendations.

**Live Application:** https://tokenwise-llm-cost-optimizer-wine.vercel.app/

**GitHub Repository:** https://github.com/va6948/tokenwise-llm-cost-optimizer

## Features

- Workload configuration for multiple AI providers.
- Manual workload entry.
- Plain-English workload intake using Groq AI.
- Automatic extraction of monthly requests, input tokens, and output tokens.
- Workload persistence using browser localStorage.
- Monthly and annual API cost estimation.
- Caching and batch-processing savings calculations.
- Model-routing recommendations.
- Top three alternative model suggestions.
- Cost comparison and savings breakdown.
- CSV report export.
- Shareable cost-analysis result links.
- API rate limiting using Upstash Redis.
- Application-level daily Groq budget tracking.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js
- Groq API
- Groq SDK
- Upstash Redis
- Upstash Ratelimit
- Browser localStorage
- Vitest
- ESLint
- Vercel

## Installation

Clone the repository:

```bash
git clone https://github.com/va6948/tokenwise-llm-cost-optimizer.git
```

Move into the project directory:

```bash
cd tokenwise-llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env.local` file in the project root.

Configure the following environment variables:

```env
GROQ_API_KEY=your_groq_api_key

UPSTASH_REDIS_REST_URL=your_upstash_rest_url

UPSTASH_REDIS_REST_TOKEN=your_upstash_rest_token
```

Obtain the Groq API key from Groq and the Redis credentials from Upstash.

Never commit API keys, tokens, or other secrets to GitHub.

## Run the Application

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## How It Works

1. Users enter workload information manually or describe it in plain English.
2. Groq AI extracts workload information from natural-language descriptions.
3. The user reviews the populated workload fields.
4. The cost engine calculates estimated current and optimized costs.
5. TokenWise displays savings and model-routing recommendations.
6. Users can download a CSV cost report or copy a shareable result link.

## Cost Optimization

TokenWise estimates potential savings through:

- Model routing.
- Input caching.
- Batch processing.

The cost engine uses configured model pricing data and applies separate optimization calculations to avoid double-counting caching and batch savings.

## API Protection

- Upstash Redis supports API rate limiting.
- An application-level daily budget guard tracks estimated Groq API usage.
- Input validation and Content-Length checks help protect API endpoints.

**Note:** The daily Groq budget guard is an application-level estimate, not a guaranteed provider-side spending cap.

## Testing

Run the automated tests:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Important Notes

- Model prices and model availability should be verified against official provider documentation before production use.
- Model-routing recommendations are estimates and should be tested for quality before adoption.
- Groq is used for natural-language workload extraction.
- Cost calculations are performed by the application's deterministic backend.
- Workload information is saved in the user's browser.

## Future Improvements

- Add user authentication and cloud-based workload storage.
- Expand verified model pricing coverage.
- Improve workload-intake capabilities.
- Add more detailed analytics and reporting.

## Author

Developed as a Web Development Internship Assignment.
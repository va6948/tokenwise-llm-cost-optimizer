
# TokenWise – LLM Cost Optimizer

TokenWise is a web application that helps users estimate and optimize their monthly Large Language Model (LLM) API costs.

Users can enter their AI workload details manually or describe them in plain English. The application analyzes estimated costs and provides model-routing, caching, and batch-processing recommendations.

## Features

- Workload configuration for multiple AI providers.
- Manual workload entry.
- Plain-English workload intake using Groq AI.
- Automatic extraction of monthly requests, input tokens, and output tokens.
- Workload data persistence using browser localStorage.
- Monthly and annual API cost estimation.
- Caching and batch-processing savings calculations.
- Model-routing recommendations.
- Top three alternative model suggestions.
- Cost comparison and savings breakdown.
- CSV report export.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js
- Groq API
- Groq SDK
- Browser localStorage

## Project Structure

```text
llm-cost-optimizer/
│
├── app/
│   ├── api/
│   │   └── calculate/
│   │       └── route.ts
│   │
│   ├── api-intake/
│   │   └── route.ts
│   │
│   ├── data/
│   │   └── pricing.ts
│   │
│   ├── workload/
│   │   └── page.tsx
│   │
│   ├── page.tsx
│   └── layout.tsx
│
├── public/
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env.local` file in the project root.

Add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

Never commit API keys or other secrets to GitHub.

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
6. Users can download a CSV cost report.

## Cost Optimization

TokenWise estimates potential savings through:

- Model routing
- Input caching
- Batch processing

The cost engine uses configured model pricing data and applies separate optimization calculations to avoid double-counting caching and batch savings.

## Important Notes

- Model prices and model availability must be verified against official provider documentation before production use.
- Model-routing recommendations are estimates and should be tested for quality before adoption.
- Groq is used for natural-language workload extraction.
- Cost calculations are performed by the application's deterministic backend.

## Future Improvements

- Support additional LLM providers and verified model pricing.
- Add more advanced workload-intake capabilities.
- Add user authentication and saved reports.
- Implement shareable cost-analysis reports.
- Add automated testing and deployment.

## Author

Developed as a Web Development Internship Assignment.

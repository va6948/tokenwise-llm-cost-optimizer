# PRICING_SOURCES.md

## 1. Purpose

TokenWise uses model pricing information to estimate monthly LLM API costs and potential savings.

This document lists the official pricing sources used to verify model prices.

## 2. Official Provider Pricing Sources

| Provider | Official Pricing Source |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral AI | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://groq.com/pricing |

## 3. Pricing Information Required

For every supported model, the following information should be checked:

- Model name and model ID
- Input token price
- Output token price
- Cached input token price, if supported
- Batch processing discount, if supported
- Pricing unit and currency
- Date the pricing was last checked

## 4. Pricing Calculation Units

TokenWise uses the following calculation:

```text
Input Cost =
(Requests × Input Tokens × Input Price) / 1,000,000

Output Cost =
(Requests × Output Tokens × Output Price) / 1,000,000

Current Monthly Cost =
Input Cost + Output Cost
```

Prices must be converted to a consistent currency and per-million-token unit before calculation.

## 5. Pricing Verification Status

The pricing catalogue is maintained in:

`app/data/pricing.ts`

**Important:** The model names and pricing values currently configured in the application must be checked against the official provider documentation before they are treated as verified.

| Provider | Verification Status |
|---|---|
| OpenAI | Verified against official pricing documentation on 2026-12-24 |
| Anthropic | Verified against official Anthropic pricing documentation on 2026-12-24. Model names, standard rates and Batch discounts verified. Haiku has higher rates above 100,000 input tokens. Cache writes have separate 5-minute and 1-hour prices |
| Google Gemini | Verified against official pricing documentation on 2026-12-24. Batch and caching discounts can stack; explicit cache storage may incur additional charges |
| Mistral AI | Verified against official pricing documentation on 2026-12-24. Standard model prices verified. Cached input pricing is listed only for Mistral Large 4 among the three selected models |
| DeepSeek | Verified against official pricing documentation on 2026-12-24. Peak and off-peak rates and cache-hit prices verified. Calculator currently uses peak rates |
| Groq | Verified against official pricing documentation on 2026-12-24. GPT-OSS 120B and 20B prices, cached input rates, and Batch API discounts verified. Batch and caching discounts do not stack |

## 6. Pricing Update Policy

1. Check the provider's official pricing page.
2. Confirm that the model ID is valid.
3. Record input and output prices.
4. Check caching and batch pricing eligibility.
5. Update `app/data/pricing.ts`.
6. Record the verification date.
7. Re-run the cost calculation tests.

## 7. Disclaimer

TokenWise provides estimated API costs based on its configured pricing catalogue.

Actual costs may differ because of provider pricing changes, model availability, caching eligibility, batch processing rules, and other billing conditions.

Users should confirm final costs with their API providers.
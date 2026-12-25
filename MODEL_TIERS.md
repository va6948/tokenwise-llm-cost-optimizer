# MODEL_TIERS.md

## 1. Purpose

TokenWise groups language models into three pricing and capability tiers to help users compare cost-saving options.

Model tiers are approximate categories, not guarantees of model quality.

## 2. Model Tier Definitions

### Flagship Tier

- Designed for complex reasoning and demanding tasks.
- Suitable when high accuracy and advanced capabilities are required.
- Usually has a higher API price.
- Recommended when the workload must stay at the frontier.

### Mid-Tier

- Designed for general-purpose tasks.
- Can provide a balance between cost and capability.
- May be suitable for summarisation, extraction, and ordinary chat workloads.
- Recommended when good-enough quality is acceptable.

### Budget Tier

- Designed for simpler or cost-sensitive workloads.
- Usually has a lower API price.
- May be suitable for classification and straightforward extraction.
- Recommended only when the model meets the workload's quality requirements.

## 3. Supported Providers

TokenWise supports these provider categories:

| Provider | Model Catalogue |
|---|---|
| OpenAI | Flagship, mid-tier, budget |
| Anthropic | Flagship, mid-tier, budget |
| Google Gemini | Flagship, mid-tier, budget |
| Mistral AI | Flagship, mid-tier, budget |
| DeepSeek | Flagship, mid-tier, budget |
| Groq | Hosted open-weight models |

## 4. Quality Requirements and Recommendations

| User Requirement | Recommendation Behaviour |
|---|---|
| Must stay frontier | Keep the current model; do not recommend a downgrade |
| Good enough is fine | Consider eligible mid-tier models |
| Cheapest that works | Consider eligible budget and mid-tier models |

Recommendations should:
- Prefer models from the same provider.
- Avoid recommending a more expensive model as a cost-saving option.
- Show estimated savings transparently.
- Never claim that a cheaper model has identical quality.
- Allow users to review recommendations before switching.

## 5. Model Classification

Model classifications are maintained in:

`app/data/pricing.ts`

Every model should be assigned a tier based on:
- Official model documentation
- Intended capabilities
- Published pricing
- Appropriate workload use cases

**Verification status:** The current model IDs and tier assignments must be reviewed against official provider documentation before final submission.

## 6. Important Limitations

- Model capabilities differ between providers.
- Lower price does not guarantee equivalent output quality.
- Performance depends on the actual task and prompt.
- Model availability and prices can change.
- Recommendations are estimates and should be tested before production use.

## 7. Recommendation Principle

TokenWise follows this principle:

**Choose the least expensive model that satisfies the user's quality requirements.**

Cost savings should never be presented as guaranteed without evaluating the actual workload.
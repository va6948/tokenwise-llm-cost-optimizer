# UNIT_ECONOMICS.md

## 1. Overview

Unit economics describes the costs and potential revenue associated with providing TokenWise to users.

TokenWise is currently a development project. The figures below are planning assumptions, not actual business results.

## 2. Main Cost Components

Potential operating costs include:

| Cost Component | Purpose |
|---|---|
| Hosting | Running the Next.js application |
| Groq API | Processing plain-English workload descriptions |
| Database | Storing user information and saved reports |
| Domain | Providing a custom website address |
| Monitoring | Tracking application performance and errors |

## 3. AI API Costs

TokenWise uses the Groq API for natural-language workload extraction.

AI usage costs depend on:
- Number of API requests.
- Input tokens.
- Output tokens.
- Selected model pricing.
- Provider pricing changes.

The application should enforce a daily AI spending limit of $5.

This is a planned operational safeguard that must be implemented and tested before production use.

## 4. Revenue Model

Possible future revenue sources include:

- Monthly subscriptions.
- Advanced cost analysis features.
- Team and business plans.
- Additional reporting and monitoring features.

No revenue is currently assumed because the product has not yet been commercially launched.

## 5. Example Planning Scenario

The following is a hypothetical scenario for planning purposes only.

| Metric | Example Assumption |
|---|---:|
| Monthly active users | 100 |
| Paid conversion rate | 5% |
| Paid customers | 5 |
| Monthly subscription price | $10 |
| Estimated monthly revenue | $50 |

Formula:

```text
Paid Customers =
Monthly Active Users × Paid Conversion Rate

Monthly Revenue =
Paid Customers × Subscription Price
```

## 6. Cost and Profit Considerations

To estimate monthly operating profit:

```text
Monthly Operating Profit =
Monthly Revenue - Monthly Operating Costs
```

Actual profitability depends on hosting, AI usage, infrastructure, customer support, and other business expenses.

## 7. Important Assumptions

- The example figures are not measured results.
- Actual API costs must be verified using provider billing information.
- Hosting costs depend on deployment and usage.
- Customer willingness to pay has not yet been validated.
- Future subscription prices require customer research.

## 8. Future Improvements

TokenWise could improve its unit economics by:

- Optimizing LLM calls.
- Limiting unnecessary AI requests.
- Monitoring daily API spending.
- Using caching where appropriate.
- Choosing cost-effective hosting.
- Measuring customer acquisition and retention.

## 9. Conclusion

TokenWise aims to provide useful LLM cost analysis while keeping its own operating costs manageable.

Actual unit economics should be calculated after collecting real usage, infrastructure, and customer data.
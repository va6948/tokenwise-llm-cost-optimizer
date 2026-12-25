# TESTS.md

## 1. Overview

This document describes the tests used to verify the TokenWise LLM Cost Optimizer.

The tests cover:
- Cost calculation accuracy
- Caching and batch savings
- Prevention of double-counting
- Model recommendation logic
- Plain-English workload intake validation

## 2. Cost Engine Tests

### Test 1: Basic Cost Calculation
**Input:** A workload with valid monthly requests, input tokens, output tokens, and model pricing.

**Expected result:** The system calculates input cost, output cost, and total monthly cost correctly.

### Test 2: Caching Savings
**Input:** A workload with a repeated input prefix and a model with a cached input price.

**Expected result:** Caching savings are calculated using the difference between normal and cached input prices.

### Test 3: Batch Processing Savings
**Input:** A workload with batch-eligible requests and a configured batch discount.

**Expected result:** Batch savings are calculated using the eligible share and configured discount.

### Test 4: Double-Counting Prevention
**Input:** A workload where both caching and batch processing are enabled.

**Expected result:** Caching applies only to the non-batch portion, while batch discounts apply to the batch portion. The same usage is not discounted twice.

### Test 5: Model Recommendation
**Input:** A workload with a quality requirement that allows a lower-tier model.

**Expected result:** The system recommends eligible lower-cost models from the same provider and estimates potential savings.

## 3. AI Intake Validation Tests

### Test 6: Valid Natural-Language Input
**Input:** "We handle 25,000 API requests monthly, with 2,000 input tokens and 800 output tokens per request."

**Expected result:** The AI intake API returns:
- Requests: 25000
- Input tokens: 2000
- Output tokens: 800

### Test 7: Invalid or Incomplete Input
**Input:** An empty description or a description that does not contain enough usage information.

**Expected result:** The API returns a validation error or clearly identifies missing values instead of inventing usage figures.

## 4. Input Limit Test

### Test 8: Maximum Description Length
**Input:** A description longer than the permitted 2,000 characters.

**Expected result:** The API rejects the input with a clear validation message.

### Test 9: Cache-Write Cost Calculation
**Input:** A workload with 50% cache-write share and a configured cache-write price.

**Expected result:** The calculator includes the cache-write cost in the optimized monthly cost.

## 5. Test Status

These are the planned test cases. They must be executed and their actual results recorded before being marked as passed.

| Test | Area | Status |
|---|---|---|
| 1 | Basic cost calculation | Passed — automated with Vitest |
| 2 | Caching savings | Passed — automated with Vitest |
| 3 | Batch savings | Passed — automated with Vitest |
| 4 | Double-counting prevention | Passed — automated with Vitest |
| 5 | Model recommendation | Pending execution |
| 6 | Valid AI intake | Pending execution |
| 7 | Invalid AI intake | Pending execution |
| 8 | Description length limit | Pending execution |
| 9 | Cache-write cost calculation | Passed — automated with Vitest |

## 6. Notes

- Cost calculations use the pricing catalogue configured in `app/data/pricing.ts`.
- Pricing values and model availability should be verified against official provider documentation.
- AI intake results must be validated before being used for cost calculations.
- Test results should only be marked as passed after actual execution.
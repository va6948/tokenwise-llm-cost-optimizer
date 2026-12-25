import { describe, it, expect } from "vitest";
import { calculateCost } from "./calculate-cost";

const pricing = {
  inputPrice: 8,
  outputPrice: 40,
  cachedInputPrice: 0.4,
  batchDiscount: 50,
  batchSupported: true,
};

const workload = {
  requests: 10000,
  inputTokens: 1000,
  outputTokens: 500,
};

describe("calculateCost", () => {
  it("calculates the basic monthly cost", () => {
    const result = calculateCost(workload, pricing);
    expect(result.currentCost).toBe(280);
    expect(result.optimizedCost).toBe(280);
    
  });

  it("calculates batch savings", () => {
    const result = calculateCost({ ...workload, batch: 50 }, pricing);
    expect(result.batchSavings).toBe(70);
    expect(result.optimizedCost).toBe(210);
  });

  it("calculates caching savings", () => {
    const result = calculateCost({
      ...workload,
      repeatedPrefixShare: 50,
      cacheHitRate: 100,
    }, pricing);
    expect(result.cachingSavings).toBe(38);
    expect(result.optimizedCost).toBe(242);
  });

  it("avoids double-counting batch and cache savings", () => {
    const result = calculateCost({
      ...workload,
      batch: 50,
      repeatedPrefixShare: 50,
      cacheHitRate: 100,
    }, pricing);
    expect(result.batchSavings).toBe(70);
    expect(result.cachingSavings).toBe(19);
    expect(result.optimizedCost).toBe(191);
  });

  it("does not apply batch savings when batch is unsupported", () => {
    const result = calculateCost(
      { ...workload, batch: 50 },
      { ...pricing, batchSupported: false }
    );
    expect(result.batchSavings).toBe(0);
    expect(result.optimizedCost).toBe(280);
  });
  it("includes additional cache-write costs", () => {
  const result = calculateCost(
    {
      ...workload,
      cacheWriteShare: 50,
    },
    {
      ...pricing,
      cacheWritePrice: 10,
    }
  );

  expect(result.cacheWriteCost).toBe(10);
  expect(result.optimizedCost).toBe(290);
});
it("applies combined batch and caching savings when stacking is supported", () => {
  const result = calculateCost(
    {
      requests: 1000,
      inputTokens: 1000,
      outputTokens: 0,
      repeatedPrefixShare: 100,
      cacheHitRate: 100,
      batch: 100,
    },
    {
      inputPrice: 0.25,
      outputPrice: 1.5,
      cachedInputPrice: 0.025,
      batchDiscount: 50,
      batchSupported: true,
      batchAndCacheStack: true,
    }
  );

  expect(result.currentCost).toBeCloseTo(0.25);
  expect(result.batchSavings).toBeCloseTo(0.0125);
  expect(result.cachingSavings).toBeCloseTo(0.225);
  expect(result.optimizedCost).toBeCloseTo(0.0125);
});
it("applies higher pricing when input exceeds the long-context threshold", () => {
  const result = calculateCost(
    {
      requests: 10,
      inputTokens: 150000,
      outputTokens: 1000,
    },
    {
      inputPrice: 0.1,
      outputPrice: 0.5,
      longContextThreshold: 100000,
      longContextInputPrice: 0.5,
      longContextOutputPrice: 2.5,
    }
  );

  expect(result.currentCost).toBeCloseTo(0.775);
  expect(result.optimizedCost).toBeCloseTo(0.775);
});
});

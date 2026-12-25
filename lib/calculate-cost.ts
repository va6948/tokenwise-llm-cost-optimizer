type CostWorkload = {
  requests: string | number;
  inputTokens: string | number;
  outputTokens: string | number;
  repeatedPrefixShare?: string | number;
  cacheHitRate?: string | number;
  cacheWriteShare?: string | number;
  batch?: string | number;
};
type CostPricing = {
  inputPrice: number;
  outputPrice: number;
  cachedInputPrice?: number;
  cacheWritePrice?: number;
  batchDiscount?: number;
  batchSupported?: boolean;
};
export function calculateCost(
  workload: CostWorkload,
  pricing: CostPricing
) {
  const requests = Number(workload.requests);
  const inputTokens = Number(workload.inputTokens);
  const outputTokens = Number(workload.outputTokens);

  const cacheShare = Math.min(
    1,
    Math.max(0, Number(workload.repeatedPrefixShare ?? 0) / 100)
  );

  const cacheHitRate = Math.min(
    1,
    Math.max(0, Number(workload.cacheHitRate ?? 0) / 100)
  );

  const cacheWriteShare = Math.min(
  1,
  Math.max(0, Number(workload.cacheWriteShare ?? 0) / 100)
);

  const batchShare = Math.min(
    1,
    Math.max(0, Number(workload.batch ?? 0) / 100)
  );

  const inputCost =
    (requests * inputTokens * pricing.inputPrice) / 1_000_000;

  const outputCost =
    (requests * outputTokens * pricing.outputPrice) / 1_000_000;

  const currentCost = inputCost + outputCost;

  const cacheWriteCost =
  (requests *
    inputTokens *
    (1 - batchShare) *
    cacheWriteShare *
    Math.max(
      0,
      (pricing.cacheWritePrice ?? pricing.inputPrice) -
        pricing.inputPrice
    )) /
  1_000_000;

  const batchSupported = pricing.batchSupported === true;

  const batchDiscount = batchSupported
    ? (pricing.batchDiscount ?? 0) / 100
    : 0;

  const batchSavings =
    currentCost * batchShare * batchDiscount;

  const cachingSavings =
    (requests *
      inputTokens *
      (1 - batchShare) *
      cacheShare *
      cacheHitRate *
      (pricing.inputPrice -
        (pricing.cachedInputPrice ?? pricing.inputPrice))) /
    1_000_000;

  const optimizedCost = Math.max(
  0,
  currentCost - cachingSavings - batchSavings + cacheWriteCost
);

  return {
  currentCost,
  optimizedCost,
  cachingSavings,
  cacheWriteCost,
  batchSavings,
};
}

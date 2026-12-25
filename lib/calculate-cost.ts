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
  batchAndCacheStack?: boolean;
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
  ? Math.min(1, Math.max(0, (pricing.batchDiscount ?? 0) / 100))
  : 0;

const cacheDiscount =
  pricing.inputPrice > 0
    ? Math.max(
        0,
        (pricing.inputPrice -
          (pricing.cachedInputPrice ?? pricing.inputPrice)) /
          pricing.inputPrice
      )
    : 0;

const canStack = pricing.batchAndCacheStack === true;

const eligibleInputCost =
  inputCost * cacheShare * cacheHitRate;

const cachingSavings = canStack
  ? eligibleInputCost * cacheDiscount
  : eligibleInputCost * (1 - batchShare) * cacheDiscount;

const batchSavings = batchSupported
  ? (canStack
      ? currentCost - cachingSavings
      : currentCost) *
    batchShare *
    batchDiscount
  : 0;

const optimizedCost = Math.max(
  0,
  currentCost -
    cachingSavings -
    batchSavings +
    cacheWriteCost
);
  return {
  currentCost,
  optimizedCost,
  cachingSavings,
  cacheWriteCost,
  batchSavings,
};
}

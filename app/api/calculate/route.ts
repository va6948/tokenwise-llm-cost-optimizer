import { calculateCost } from "@/lib/calculate-cost";
import { NextResponse } from "next/server";
import { modelPricing } from "../../data/pricing";
import { checkRateLimit } from "@/lib/rate-limit";

type WorkloadInput = {
  provider: string;
  model: string;
  requests: string | number;
  inputTokens: string | number;
  outputTokens: string | number;
  repeatedPrefixShare?: string | number;
  cacheHitRate?: string | number;
  cacheWriteShare?: string | number;
  batch?: string | number;
  quality?: string;
  task?: string;
};

export async function POST(request: Request) {
      const contentLength = Number(request.headers.get("content-length") || 0);

  if (contentLength > 100_000) {
    return NextResponse.json(
      { error: "Request too large. Maximum size is 100 KB." },
      { status: 413 }
    );
  }
      const forwardedFor = request.headers.get("x-forwarded-for");
  const identifier =
    request.headers.get("x-real-ip") ||
    forwardedFor?.split(",")[0]?.trim() ||
    "anonymous";

  const rateLimit = await checkRateLimit(identifier);

  if (!rateLimit.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in one minute." },
      { status: 429 }
    );
  }
  try {
    const body = await request.json();
    const workloads = body.workloads;

    if (!Array.isArray(workloads) || workloads.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one workload." },
        { status: 400 }
      );
    }

    if (workloads.length > 50) {
      return NextResponse.json(
        { error: "Maximum 50 workloads are allowed." },
        { status: 400 }
      );
    }

    
let currentTotal = 0;
let optimizedTotal = 0;
let routingPotentialSavingsTotal = 0;
let cachingSavingsTotal = 0;
let cacheWriteCostTotal = 0;
let batchSavingsTotal = 0;

    const results = workloads.map((workload: WorkloadInput) => {
      const provider = String(workload.provider ?? "").trim();
      const model = String(workload.model ?? "").trim();

      const requests = Number(workload.requests);
      const inputTokens = Number(workload.inputTokens);
      const outputTokens = Number(workload.outputTokens);
      const cacheShare = Number(workload.repeatedPrefixShare ?? 0);
      const batchShare = Number(workload.batch ?? 0);

      
if (
  !Number.isFinite(requests) ||
  !Number.isFinite(inputTokens) ||
  !Number.isFinite(outputTokens) ||
  !Number.isFinite(cacheShare) ||
  !Number.isFinite(batchShare) ||
  requests <= 0 ||
  requests > 100_000_000 ||
  inputTokens < 0 ||
  inputTokens > 2_000_000 ||
  outputTokens < 0 ||
  outputTokens > 2_000_000 ||
  cacheShare < 0 ||
  cacheShare > 100 ||
  batchShare < 0 ||
  batchShare > 100
) {
  throw new Error("Please enter valid workload numbers.");
}


      const pricing = modelPricing.find(
        (item) =>
          item.provider.toLowerCase() === provider.toLowerCase() &&
          item.model.toLowerCase() === model.toLowerCase()
      );

      if (!pricing) {
        throw new Error(
          `Pricing is not available for ${provider} model "${model}".`
        );
      }

      const current = calculateCost(workload, {
  ...pricing,
  cacheWritePrice: pricing.cacheWritePrice,
});

      currentTotal += current.currentCost;
      optimizedTotal += current.optimizedCost;
      cachingSavingsTotal += current.cachingSavings;
      cacheWriteCostTotal += current.cacheWriteCost;
      batchSavingsTotal += current.batchSavings;
     // Routing recommendations are based on the selected quality tier.
      const quality = String(workload.quality ?? "Must stay frontier");

      const tierRank = {
        budget: 1,
        "mid-tier": 2,
        flagship: 3,
      };

      const currentRank = tierRank[pricing.tier];

      let allowedTiers: string[] = [];

      if (quality === "Good enough is fine") {
        allowedTiers = ["mid-tier"];
      } else if (quality === "Cheapest that works") {
        allowedTiers = ["budget", "mid-tier"];
      }

let routingRecommendation = null;
let topModelAlternatives: {
  model: string;
  tier: string;
  estimatedMonthlyCost: number;
  estimatedSavings: number;
  reason: string;
}[] = [];

if (allowedTiers.length > 0) {
  const candidates = modelPricing
    .filter(
      (item) =>
        item.provider.toLowerCase() === provider.toLowerCase() &&
        item.model !== pricing.model &&
        allowedTiers.includes(item.tier) &&
        tierRank[item.tier] <= currentRank
    )
    .map((candidate) => {
      const candidateCost = calculateCost(workload, candidate);

      return {
        model: candidate.model,
        tier: candidate.tier,
        estimatedMonthlyCost: candidateCost.optimizedCost,
        estimatedSavings:
          current.optimizedCost - candidateCost.optimizedCost,
      };
    })
    .filter((candidate) => candidate.estimatedSavings > 0)
    .sort(
      (a, b) =>
        a.estimatedMonthlyCost - b.estimatedMonthlyCost
    )
    .slice(0, 3);

  topModelAlternatives = candidates.map((candidate) => ({
    ...candidate,
    estimatedMonthlyCost: Number(
      candidate.estimatedMonthlyCost.toFixed(2)
    ),
    estimatedSavings: Number(
      candidate.estimatedSavings.toFixed(2)
    ),
    reason: "Estimated lower cost. Test quality before switching.",
  }));

  if (topModelAlternatives.length > 0) {
    routingRecommendation = topModelAlternatives[0];

    routingPotentialSavingsTotal +=
      topModelAlternatives[0].estimatedSavings;
  }
}

      return {
        provider,
        model: pricing.model,
        tier: pricing.tier,
         
        quality,
        topModelAlternatives,
        cachingSavings: Number(current.cachingSavings.toFixed(2)),
        cacheWriteCost: Number(current.cacheWriteCost.toFixed(2)),
        batchSavings: Number(current.batchSavings.toFixed(2)),
        currentMonthlyCost: Number(
          current.currentCost.toFixed(2)
        ),
        optimizedMonthlyCost: Number(
          current.optimizedCost.toFixed(2)
        ),
        monthlySavings: Number(
          (
            current.currentCost - current.optimizedCost
          ).toFixed(2)
        ),
        routingRecommendation: routingRecommendation
          ? {
              ...routingRecommendation,
              estimatedMonthlyCost: Number(
                routingRecommendation.estimatedMonthlyCost.toFixed(2)
              ),
              estimatedSavings: Number(
                routingRecommendation.estimatedSavings.toFixed(2)
              ),
            }
          : null,
        inputCost: Number(
          (
            (requests * inputTokens * pricing.inputPrice) /
            1_000_000
          ).toFixed(4)
        ),
        outputCost: Number(
          (
            (requests * outputTokens * pricing.outputPrice) /
            1_000_000
          ).toFixed(4)
        ),
        cacheShare,
        batchShare,
        pricingSource: pricing.source,
      };
    });

    const currentMonthlyCost = Number(currentTotal.toFixed(2));
    const optimizedMonthlyCost = Number(optimizedTotal.toFixed(2));
    const monthlySavings = Number(
      (currentMonthlyCost - optimizedMonthlyCost).toFixed(2)
    );

    return NextResponse.json({
      currentMonthlyCost,
      optimizedMonthlyCost,
      monthlySavings,
      annualSavings: Number((monthlySavings * 12).toFixed(2)),
      cachingSavings: Number(cachingSavingsTotal.toFixed(2)),
      cacheWriteCost: Number(cacheWriteCostTotal.toFixed(2)),
      batchSavings: Number(batchSavingsTotal.toFixed(2)), 
      routingPotentialSavings: Number(
        routingPotentialSavingsTotal.toFixed(2)
      ),
      results,
      note:
        "Routing savings are estimates for switching the full workload " +
        "to the suggested model. They are separate from optimized totals " +
        "and are not added to the overall savings. Test model quality " +
        "before switching. Caching is applied only to the non-batch " +
        "portion to avoid double-counting.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Something went wrong.",
      },
      { status: 400 }
    );
  }
}


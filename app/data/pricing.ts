export type ModelPricing = {
  provider: string;
  model: string;
  tier: "flagship" | "mid-tier" | "budget";

  // Standard token prices per million tokens
  inputPrice: number;
  outputPrice: number;

  // Prompt caching
  cachedInputPrice?: number;
  cacheWritePrice?: number;
  cacheWritePrice12h?: number;
  cacheWritePrice5m?: number;
  cacheWritePrice1h?: number;

  // Batch processing
  batchDiscount?: number;
  batchSupported?: boolean;
  batchAndCacheStack?: boolean;

  // Context pricing
  longContextThreshold?: number;
  longContextInputPrice?: number;
  longContextOutputPrice?: number;
  longContextCachedInputPrice?: number;
  longContextCacheWritePrice5m?: number;
  longContextCacheWritePrice1h?: number;

  source: string;
  sourceChecked: string;
  notes?: string;
};

export const modelPricing: ModelPricing[] = [
  // OPENAI
  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    tier: "flagship",
    inputPrice: 8,
    outputPrice: 40,
    cachedInputPrice: 0.4,
    cacheWritePrice: 10,
    cacheWritePrice12h: 20,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://developers.openai.com/api/docs/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    tier: "mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    cacheWritePrice: 2.5,
    cacheWritePrice12h: 5,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://developers.openai.com/api/docs/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "OpenAI",
    model: "gpt-6.1-terra",
    tier: "mid-tier",
    inputPrice: 1,
    outputPrice: 5,
    cachedInputPrice: 0.05,
    cacheWritePrice: 1.25,
    cacheWritePrice12h: 2.5,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://developers.openai.com/api/docs/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    tier: "budget",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    cacheWritePrice: 0.125,
    cacheWritePrice12h: 0.25,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://developers.openai.com/api/docs/pricing",
    sourceChecked: "2026-12-25",
  },

  // ANTHROPIC
  {
    provider: "Anthropic",
    model: "claude-fable-5-2",
    cacheWritePrice5m: 10,
    cacheWritePrice1h: 16,
    tier: "flagship",
    inputPrice: 8,
    outputPrice: 40,
    cachedInputPrice: 0.2,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: true,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "Anthropic",
    model: "claude-opus-5-5",
    tier: "mid-tier",
    inputPrice: 4,
    outputPrice: 20,
    cachedInputPrice: 0.2,
    cacheWritePrice5m: 5,
    cacheWritePrice1h: 8,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: true,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "Anthropic",
    model: "claude-sonnet-5-5",
    tier: "mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cachedInputPrice: 0.1,
    cacheWritePrice5m: 2.5,
    cacheWritePrice1h: 4,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: true,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "Anthropic",
    model: "claude-haiku-5-5",
    tier: "budget",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cachedInputPrice: 0.01,
    longContextThreshold: 100000,
    longContextInputPrice: 0.5,
    longContextOutputPrice: 2.5,
    longContextCachedInputPrice: 0.05,
    longContextCacheWritePrice5m: 0.625,
    longContextCacheWritePrice1h: 1,
    cacheWritePrice5m: 0.125,
    cacheWritePrice1h: 0.20,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: true,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
    sourceChecked: "2026-12-25",
    notes: "Starting input rate applies to prompts up to 100,000 tokens. Higher input rates apply above 100,000 tokens. Cache writes and cache reads have separate pricing.",
  },

  // GOOGLE GEMINI
  {
    provider: "Google Gemini",
    model: "gemini-3.1-flash-lite",
    tier: "budget",
    inputPrice: 0.25,
    outputPrice: 1.5,
    cachedInputPrice: 0.025,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: true,
    source: "https://ai.google.dev/gemini-api/docs/pricing",
    sourceChecked: "2026-12-25",
    notes: "Paid standard text pricing. Cached input savings are estimates; explicit context caching may also incur storage charges.",
  },

  // MISTRAL
  {
    provider: "Mistral",
    model: "Mistral Large 4",
    tier: "flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cachedInputPrice: 0.07,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://docs.mistral.ai/inference/pricing",
    sourceChecked: "2026-12-24",
  },
  {
    provider: "Mistral",
    model: "Mistral Small 4",
    tier: "mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://docs.mistral.ai/inference/pricing",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "Mistral",
    model: "Ministral 3 (3B)",
    tier: "budget",
    inputPrice: 0.1,
    outputPrice: 0.1,
    batchDiscount: 50,
    batchSupported: true,
    source: "https://docs.mistral.ai/inference/pricing",
    sourceChecked: "2026-12-25",
  },

  // DEEPSEEK
  {
    provider: "DeepSeek",
    model: "deepseek-v4-pro",
    tier: "flagship",
    inputPrice: 1.32,
    outputPrice: 3.96,
    cachedInputPrice: 0.044,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    sourceChecked: "2026-12-25",
    notes: "Peak-hour rates. Off-peak rates are 50% lower. Cache-hit savings are estimates; actual hits depend on matching persisted prompt prefixes.",
  },
  {
    provider: "DeepSeek",
    model: "deepseek-flash",
    tier: "budget",
    inputPrice: 0.3,
    outputPrice: 1.2,
    cachedInputPrice: 0.006,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    sourceChecked: "2026-12-25",
    notes: "Peak-hour rates. Off-peak rates are 50% lower. Cache-hit savings are estimates; actual hits depend on matching persisted prompt prefixes.",
  },

  // GROQ - HOSTED OPEN-WEIGHT MODELS
  {
    provider: "Groq",
    model: "openai/gpt-oss-120b",
    tier: "flagship",
    inputPrice: 0.33,
    outputPrice: 0.71,
    cachedInputPrice: 0.17,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: false,
    source: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    sourceChecked: "2026-12-25",
  },
  {
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    tier: "budget",
    inputPrice: 0.17,
    outputPrice: 0.36,
    cachedInputPrice: 0.09,
    batchDiscount: 50,
    batchSupported: true,
    batchAndCacheStack: false,
    source: "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    sourceChecked: "2026-12-25",
  },
];


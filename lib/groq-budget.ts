
import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

const DAILY_LIMIT_MICRO_USD = 5_000_000;
const INPUT_PRICE_PER_MILLION = 0.17;
const OUTPUT_PRICE_PER_MILLION = 0.36;

const RESERVE_SCRIPT = `
local current = tonumber(redis.call("GET", KEYS[1]) or "0")
local amount = tonumber(ARGV[1])
local limit = tonumber(ARGV[2])
local ttl = tonumber(ARGV[3])

if current + amount > limit then
  return 0
end

redis.call("INCRBY", KEYS[1], amount)
redis.call("EXPIRE", KEYS[1], ttl)

return 1
`;

const SETTLE_SCRIPT = `
local current = tonumber(redis.call("GET", KEYS[1]) or "0")
local reserved = tonumber(ARGV[1])
local actual = tonumber(ARGV[2])
local ttl = tonumber(ARGV[3])

local updated = math.max(0, current - reserved + actual)

redis.call("SET", KEYS[1], updated, "EX", ttl)

return updated
`;

function getDailyKeyAndTtl() {
  const now = new Date();

  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  const key = `tokenwise:groq-budget:${date}`;

  const parts = date.split("-").map(Number);
  const nextMidnightUtc =
    Date.UTC(parts[0], parts[1] - 1, parts[2] + 1) -
    5.5 * 60 * 60 * 1000;

  const ttl = Math.max(
  1,
  Math.ceil((nextMidnightUtc - now.getTime()) / 1000)
);

  return { key, ttl };
}

function calculateMicroUsd(
  inputTokens: number,
  outputTokens: number
) {
  return Math.ceil(
    inputTokens * INPUT_PRICE_PER_MILLION +
      outputTokens * OUTPUT_PRICE_PER_MILLION
  );
}

export async function reserveGroqBudget(
  systemPrompt: string,
  description: string,
  maxOutputTokens: number
) {
  const inputBytes = new TextEncoder().encode(
    systemPrompt + description
  ).length;

  // Conservative allowance for tokenization and message formatting.
  const maxInputTokens = inputBytes + 1000;

  const reservation = calculateMicroUsd(
    maxInputTokens,
    maxOutputTokens
  );

  const { key, ttl } = getDailyKeyAndTtl();

  const result = await redis.eval(
    RESERVE_SCRIPT,
    [key],
    [
      reservation,
      DAILY_LIMIT_MICRO_USD,
      ttl,
    ]
  );

  if (Number(result) !== 1) {
    return null;
  }

  return {
    key,
    reservedMicroUsd: reservation,
    ttl,
  };
}

export async function settleGroqBudget(
  reservation: {
    key: string;
    reservedMicroUsd: number;
    ttl: number;
  },
  actualInputTokens: number,
  actualOutputTokens: number
) {
  const actualCost = calculateMicroUsd(
    actualInputTokens,
    actualOutputTokens
  );

  await redis.eval(
    SETTLE_SCRIPT,
    [reservation.key],
    [
      reservation.reservedMicroUsd,
      actualCost,
      reservation.ttl,
    ]
  );
}

export async function releaseGroqBudget(
  reservation: {
    key: string;
    reservedMicroUsd: number;
    ttl: number;
  }
) {
  await settleGroqBudget(reservation, 0, 0);
}

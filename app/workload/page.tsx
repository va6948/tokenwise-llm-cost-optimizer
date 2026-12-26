
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Workload = {
  id: number;
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  caching: string;
  batch: string;
};


type CalculationResult = {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  cachingSavings: number;
  cacheWriteCost: number;
  batchSavings: number;
  routingPotentialSavings: number;

  results: {
    provider: string;
    model: string;
    tier: string;
    quality: string;

    currentMonthlyCost: number;
    optimizedMonthlyCost: number;
    monthlySavings: number;
    cachingSavings: number;
    cacheWriteCost: number;
    batchSavings: number;

    routingRecommendation: {
      model: string;
      tier: string;
      estimatedMonthlyCost: number;
      estimatedSavings: number;
      reason: string;
    } | null;

    topModelAlternatives: {
      model: string;
      tier: string;
      estimatedMonthlyCost: number;
      estimatedSavings: number;
      reason: string;
    }[];
  }[];

  note: string;
};

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
];

const emptyWorkload = (id: number): Workload => ({
  id,
  provider: "OpenAI",
  model: "",
  requests: "",
  inputTokens: "",
  outputTokens: "",
  task: "Chat",
  quality: "Good enough is fine",
  caching: "0",
  batch: "0",
});

export default function WorkloadPage() {
  const [workloads, setWorkloads] = useState<Workload[]>([
    emptyWorkload(1),
  ]);

  const [saved, setSaved] = useState(false);
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [description, setDescription] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [intakeLoading, setIntakeLoading] = useState(false);

  // Restore saved data
  
  // Restore saved data
  useEffect(() => {
    const restoreWorkloads = () => {
      try {
        const params = new URLSearchParams(window.location.search);
const sharedResult = params.get("result");

if (sharedResult) {
  try {
    const normalizedResult = sharedResult
  .replace(/-/g, "+")
  .replace(/_/g, "/");

const paddedResult = normalizedResult.padEnd(
  Math.ceil(normalizedResult.length / 4) * 4,
  "="
);

const parsedResult = JSON.parse(
  decodeURIComponent(atob(paddedResult))
);

    if (
      parsedResult &&
      typeof parsedResult.currentMonthlyCost === "number" &&
      Array.isArray(parsedResult.results)
    ) {
      setResult(parsedResult as CalculationResult);
      setShareUrl(window.location.href);
    }
  } catch {
    console.error("Could not restore shared results");
  }
}
        const stored = localStorage.getItem("tokenwise-workloads");

        if (stored) {
          const parsed = JSON.parse(stored);

          if (Array.isArray(parsed) && parsed.length > 0) {
            setWorkloads(parsed);
          }
        }
      } catch {
        console.error("Could not restore workloads");
      }
    };

    const timer = window.setTimeout(restoreWorkloads, 0);

    return () => window.clearTimeout(timer);
  }, []);


  // Update workload fields
  function updateWorkload(
    id: number,
    field: keyof Workload,
    value: string
  ) {
    setWorkloads((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );

    setSaved(false);
    setResult(null);
  }

  // Add workload
  function addWorkload() {
    const nextId =
      Math.max(0, ...workloads.map((w) => w.id)) + 1;

    setWorkloads([...workloads, emptyWorkload(nextId)]);
    setResult(null);
  }


async function processDescription() {
  if (!description.trim()) {
    alert("Please describe your AI workload.");
    return;
  }

  setIntakeLoading(true);

  try {
    const response = await fetch("/api-intake", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ description }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to process description.");
    }

    const providerMatch = description.match(
      /\b(OpenAI|Anthropic|Google Gemini|Mistral|DeepSeek|Groq)\b/i
    );

    const detectedProvider = providerMatch
      ? providerMatch[0].toLowerCase()
      : "";

    const provider =
      detectedProvider === "openai" ? "OpenAI" :
      detectedProvider === "anthropic" ? "Anthropic" :
      detectedProvider === "google gemini" ? "Google Gemini" :
      detectedProvider === "mistral" ? "Mistral" :
      detectedProvider === "deepseek" ? "DeepSeek" :
      detectedProvider === "groq" ? "Groq" :
      "";

    setWorkloads((previous) =>
      previous.map((item, index) =>
        index === 0
          ? {
              ...item,
              ...(provider
  ? {
      provider,
      model: "",
    }
  : {}),
              requests: String(data.workload.requests),
              inputTokens: String(data.workload.inputTokens),
              outputTokens: String(data.workload.outputTokens),
            }
          : item
      )
    );

    setResult(null);
    alert("Workload details filled successfully!");
  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : "Something went wrong."
    );
  } finally {
    setIntakeLoading(false);
  }
}
  // Remove workload
  function removeWorkload(id: number) {
    if (workloads.length === 1) return;

    setWorkloads(workloads.filter((w) => w.id !== id));
    setResult(null);
    setSaved(false);
  }

  // Validate workload information
  function validateWorkloads() {
    return workloads.every((w) => {
      const requests = Number(w.requests);
      const input = Number(w.inputTokens);
      const output = Number(w.outputTokens);
      const caching = Number(w.caching);
      const batch = Number(w.batch);

      return (
        w.model.trim().length > 0 &&
        Number.isFinite(requests) &&
        Number.isFinite(input) &&
        Number.isFinite(output) &&
        Number.isFinite(caching) &&
        Number.isFinite(batch) &&
        requests > 0 &&
        input >= 0 &&
        output >= 0 &&
        caching >= 0 &&
        caching <= 100 &&
        batch >= 0 &&
        batch <= 100
      );
    });
  }

  // Save workloads
  function saveWorkloads() {
    if (!validateWorkloads()) {
      alert("Please complete all fields with valid values.");
      return false;
    }

    localStorage.setItem(
      "tokenwise-workloads",
      JSON.stringify(workloads)
    );

    setSaved(true);
    return true;
  }
  function downloadCSV() {
  if (!result) return;

  const headers = [
    "Provider",
    "Model",
    "Tier",
    "Current Monthly Cost",
    "Optimized Monthly Cost",
    "Monthly Savings",
    "Caching Savings",
    "Cache-Write Cost",
    "Batch Savings",
    "Recommended Model",
  ];

  const rows = result.results.map((item) => [
    item.provider,
    item.model,
    item.tier,
    item.currentMonthlyCost,
    item.optimizedMonthlyCost,
    item.monthlySavings,
    item.cachingSavings,
    item.cacheWriteCost,
    item.batchSavings,
    item.routingRecommendation?.model ?? "No recommendation",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "tokenwise-cost-analysis.csv";
  link.click();

  URL.revokeObjectURL(url);
}

 // Calculate costs using API
  async function calculateCosts() {
    if (!validateWorkloads()) {
      alert("Please enter valid workload details first.");
      return;
    }
      localStorage.setItem(
    "tokenwise-workloads",
    JSON.stringify(workloads)
  );

  setSaved(true);
  setCalculating(true);
  setResult(null);

  try {
    const response = await fetch("/api/calculate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        workloads: workloads.map((item) => ({
          ...item,
          repeatedPrefixShare: Number(item.caching ?? 0),
        })),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Calculation failed.");
    }

    setResult(data);

const encodedResult = btoa(
  encodeURIComponent(JSON.stringify(data))
)
  .replace(/\+/g, "-")
  .replace(/\//g, "_")
  .replace(/=+$/, "");
const newShareUrl =
  `${window.location.origin}/workload?result=${encodedResult}`;

setShareUrl(newShareUrl);
  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : "Something went wrong."
    );
  } finally {
    setCalculating(false);
  }
}

  return (
    <main className="min-h-screen bg-[#080d1b] text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-white/10">
        <Link href="/" className="text-2xl font-bold">
  Token<span className="text-violet-400">Wise</span>
</Link>

<Link href="/" className="text-gray-400 hover:text-white">
  ← Back to Home
</Link>
      </nav>

      <section className="max-w-5xl mx-auto px-5 py-12">

        {/* Page Heading */}
        <div className="text-center mb-12">
          <p className="text-violet-400 font-semibold">
            WORKLOAD CONFIGURATION
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Analyze Your AI Workload
          </h1>

          <p className="text-gray-400 mt-5">
            Enter your API usage details to discover
            opportunities for reducing your LLM costs.
          </p>
        </div>

{/* Plain English Workload Intake */}
<div className="bg-gray-900 border border-violet-500/30 rounded-2xl p-6 mb-10">
  <h2 className="text-2xl font-bold mb-3">
    ✨ Describe Your AI Workload
  </h2>

  <p className="text-gray-400 mb-4">
    Describe your monthly API usage in simple English.
    TokenWise will fill in the workload details for you.
  </p>

  <textarea
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    placeholder="Example: I have 10000 API requests per month, 1000 input tokens and 500 output tokens per request."
    className="w-full min-h-28 bg-gray-800 border border-gray-700 rounded-xl p-4 text-white outline-none focus:border-violet-500"
  />

  <button
    onClick={processDescription}
    disabled={intakeLoading}
    className="mt-4 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg font-semibold transition"
  >
    {intakeLoading ? "Processing..." : "✨ Generate Workload Details"}
  </button>
</div>


        {/* Workload Cards */}
        {workloads.map((workload, index) => (

          <div
            key={workload.id}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-9 mb-8"
          >

            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">
                Workload #{index + 1}
              </h2>

              {workloads.length > 1 && (
                <button
                  onClick={() => removeWorkload(workload.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              )}
            </div>

            {/* Provider and Model */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  AI Provider
                </label>

                <select
                  value={workload.provider}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "provider",
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3 text-white"
                >
                  {providers.map((provider) => (
                    <option key={provider}>{provider}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Model Name
                </label>

                <input
                  value={workload.model}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "model",
                      e.target.value
                    )
                  }
                  placeholder="Enter your model ID"
                  className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3 text-white"
                />
              </div>

            </div>

            {/* Monthly API Usage */}
            <h3 className="text-lg font-semibold mt-9 mb-5">
              Monthly API Usage
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {[
                ["Monthly Requests", "requests", "100000"],
                ["Input Tokens / Request", "inputTokens", "2000"],
                ["Output Tokens / Request", "outputTokens", "500"],
              ].map(([label, field, placeholder]) => (

                <div key={field}>
                  <label className="block text-sm text-gray-300 mb-2">
                    {label}
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={workload[field as keyof Workload]}
                    onChange={(e) =>
                      updateWorkload(
                        workload.id,
                        field as keyof Workload,
                        e.target.value
                      )
                    }
                    placeholder={placeholder}
                    className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3 text-white"
                  />
                </div>

              ))}

            </div>

            {/* Task and Quality */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-9">

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Task Type
                </label>

                <select
                  value={workload.task}
                  onChange={(e) =>
                    updateWorkload(workload.id, "task", e.target.value)
                  }
                  className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3"
                >
                  {[
                    "Chat",
                    "Classification / Extraction",
                    "Summarisation",
                    "Code Generation",
                    "RAG / Q&A",
                    "Agentic / Multi-step",
                  ].map((task) => (
                    <option key={task}>{task}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Quality Requirement
                </label>

                <select
                  value={workload.quality}
                  onChange={(e) =>
                    updateWorkload(workload.id, "quality", e.target.value)
                  }
                  className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3"
                >
                  {[
                    "Must stay frontier",
                    "Good enough is fine",
                    "Cheapest that works",
                  ].map((quality) => (
                    <option key={quality}>{quality}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Optimization Settings */}
            <h3 className="text-lg font-semibold mt-9 mb-5">
              Optimization Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Repeated Input Prefix (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.caching}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "caching",
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Percentage of input tokens repeated across requests.
                </p>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Requests That Can Wait 24 Hours (%)
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  value={workload.batch}
                  onChange={(e) =>
                    updateWorkload(
                      workload.id,
                      "batch",
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg bg-[#151e32] border border-white/10 p-3"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Percentage of requests suitable for batch processing.
                </p>
              </div>

            </div>

          </div>
        ))}

        {/* Add Workload */}
        <button
          onClick={addWorkload}
          className="w-full rounded-xl border border-dashed border-violet-400/50 py-4 text-violet-300 hover:bg-violet-500/10 transition"
        >
          + Add Another Workload
        </button>

        {/* Save Button */}
        <button
          onClick={saveWorkloads}
          className="w-full mt-6 rounded-xl bg-violet-600 py-4 font-bold text-lg hover:bg-violet-500 transition"
        >
          Save Workload Details →
        </button>

        {saved && (
          <p className="text-center text-green-400 mt-5">
            ✓ Workload details saved successfully!
          </p>
        )}

        {/* Calculate Button */}
        <button
          onClick={calculateCosts}
          disabled={calculating}
          className="w-full mt-4 rounded-xl bg-green-600 py-4 font-bold text-lg hover:bg-green-500 transition disabled:opacity-50"
        >
          {calculating ? "Calculating..." : "Calculate My Costs →"}
        </button>
        {result && (
  <button
    onClick={async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        alert("Shareable link copied successfully!");
      } catch {
        alert("Could not copy the link. Please copy it manually.");
      }
    }}
    className="w-full mt-4 rounded-xl bg-blue-600 py-4 font-bold text-lg hover:bg-blue-500 transition"
  >
    🔗 Copy Shareable Result Link
  </button>
)}

        {/* Results */}
        {result && (
          <div className="mt-10 rounded-2xl border border-violet-400/30 bg-white/5 p-6 md:p-9">

            <h2 className="text-2xl font-bold mb-6">
              Your Cost Analysis
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div className="rounded-xl bg-[#151e32] p-5">
                <p className="text-gray-400 text-sm">
                  Current Monthly Cost
                </p>
                <p className="text-3xl font-bold mt-2">
                  ${result.currentMonthlyCost.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl bg-[#151e32] p-5">
                <p className="text-gray-400 text-sm">
                  Optimized Monthly Cost
                </p>
                <p className="text-3xl font-bold mt-2">
                  ${result.optimizedMonthlyCost.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl bg-[#151e32] p-5">
                <p className="text-gray-400 text-sm">
                  Monthly Savings
                </p>
                <p className="text-3xl font-bold text-green-400 mt-2">
                  ${result.monthlySavings.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl bg-[#151e32] p-5">
                <p className="text-gray-400 text-sm">
                  Annual Savings
                </p>
                <p className="text-3xl font-bold text-green-400 mt-2">
                  ${result.annualSavings.toFixed(2)}
                </p>
              </div>

            </div>

   
{/* Cost Comparison Chart */}
<div className="rounded-2xl bg-[#151e32] border border-violet-400/20 p-6 mt-8">

  <h3 className="text-xl font-bold mb-6">
    Cost Comparison Chart
  </h3>

  {[
    {
      label: "Current Monthly Cost",
      amount: result.currentMonthlyCost,
      color: "bg-red-400",
    },
    {
      label: "Optimized Monthly Cost",
      amount: result.optimizedMonthlyCost,
      color: "bg-blue-400",
    },
    {
      label: "Estimated Cost After Model Routing",
      amount: Math.max(
        0,
        result.optimizedMonthlyCost -
          result.routingPotentialSavings
      ),
      color: "bg-green-400",
    },
  ].map((item, index) => (
    <div key={index} className="mb-6">

      <div className="flex justify-between gap-3 mb-2">
        <span className="text-sm text-gray-300">
          {item.label}
        </span>

        <span className="font-semibold text-white">
          ${item.amount.toFixed(2)}
        </span>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-3">
        <div
          className={`${item.color} h-3 rounded-full`}
          style={{
            width: `${
              (item.amount /
                Math.max(result.currentMonthlyCost, 1)) *
              100
            }%`,
          }}
        />
      </div>

    </div>
  ))}

  <p className="text-xs text-gray-400 mt-4">
    Model-routing cost is an estimate, assuming the full
    workload uses the recommended models. It is not a
    verified production cost.
  </p>

</div>
  
{/* Savings Breakdown */}
<div className="rounded-2xl bg-[#151e32] border border-violet-400/20 p-6 mt-8">

  <h3 className="text-xl font-bold mb-6">
    Savings Breakdown
  </h3>

  <div className="space-y-5">

    <div className="flex justify-between items-center">
      <span className="text-gray-300">
        Caching Savings
      </span>
      <span className="text-green-400 font-bold">
        ${result.cachingSavings.toFixed(2)}
      </span>
    </div>
        <div className="flex justify-between items-center">
      <span className="text-gray-300">
        Cache-Write Cost
      </span>
      <span className="text-orange-400 font-bold">
        ${result.cacheWriteCost.toFixed(2)}
      </span>
    </div>

    <div className="flex justify-between items-center">
      <span className="text-gray-300">
        Batch Processing Savings
      </span>
      <span className="text-green-400 font-bold">
        ${result.batchSavings.toFixed(2)}
      </span>
    </div>

    <div className="flex justify-between items-center">
      <span className="text-gray-300">
        Model Routing Potential Savings
      </span>
      <span className="text-blue-400 font-bold">
        ${result.routingPotentialSavings.toFixed(2)}
      </span>
    </div>

    <div className="border-t border-white/10 pt-4 flex justify-between">
      <span className="font-semibold">
        Actual Monthly Savings
      </span>
      <span className="text-green-400 font-bold text-lg">
        ${result.monthlySavings.toFixed(2)}
      </span>
    </div>

  </div>

  <p className="text-xs text-gray-400 mt-5">
    Model routing savings are potential estimates and are
    separate from actual monthly savings.
  </p>

</div>
<div className="mt-6 flex flex-col gap-4">
  <button
    onClick={downloadCSV}
    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
  >
    📥 Download CSV Report
  </button>
  <button
  onClick={async () => {
    try {
      const encodedResult = btoa(
        encodeURIComponent(JSON.stringify(result))
      )
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const url = `${window.location.origin}/workload?result=${encodedResult}`;
      setShareUrl(url);
      await navigator.clipboard.writeText(url);
      alert("Shareable link copied successfully!");
    } catch {
      alert("Could not copy the link. Please try again.");
    }
  }}
  className="w-full mt-4 rounded-xl bg-blue-600 py-4 font-bold text-lg hover:bg-blue-500 transition"
>
  🔗 Copy Shareable Result Link
</button>
</div>
       
<h3 className="text-xl font-semibold mt-8 mb-4">
  Model Routing Recommendations
</h3>

{result.results.map((item, index) => (
  <div
    key={`routing-${index}`}
    className="rounded-xl bg-[#151e32] border border-violet-400/20 p-5 mb-4"
  >
    <p className="text-gray-400 text-sm">
      {item.provider} · Current model: {item.model}
    </p>

    {item.routingRecommendation ? (
      <>
        <p className="text-lg font-bold mt-3">
          Recommended model: {item.routingRecommendation.model}
        </p>

        <p className="text-sm text-gray-300 mt-1">
          Tier: {item.routingRecommendation.tier}
        </p>

        <p className="text-green-400 font-semibold mt-2">
          Potential additional savings: $
          {item.routingRecommendation.estimatedSavings.toFixed(2)} / month
        </p>

        <p className="text-sm text-gray-400 mt-2">
          {item.routingRecommendation.reason}
        </p>
      </>
    ) : (
      <p className="text-gray-400 mt-3">
        No cheaper model recommendation for this quality requirement.
      </p>
    )}
  </div>
))}

{/* Top 3 Model Alternatives */}
<h3 className="text-xl font-semibold mt-8 mb-4">
  Top 3 Model Alternatives
</h3>

{result.results.map((item, index) => (
  <div
    key={`alternatives-${index}`}
    className="rounded-xl bg-[#151e32] border border-violet-400/20 p-5 mb-4"
  >
    <p className="text-gray-400 text-sm mb-3">
      {item.provider} · Current model: {item.model}
    </p>

    {item.topModelAlternatives.length > 0 ? (
      item.topModelAlternatives.map((alternative, altIndex) => (
        <div
          key={alternative.model}
          className="border-t border-white/10 py-4"
        >
          <p className="font-semibold">
            {altIndex + 1}. {alternative.model}
          </p>

          <p className="text-sm text-gray-400">
            Tier: {alternative.tier}
          </p>

          <p className="text-blue-400 mt-2">
            Estimated monthly cost: $
            {alternative.estimatedMonthlyCost.toFixed(2)}
          </p>

          <p className="text-green-400 font-semibold">
            Potential savings: $
            {alternative.estimatedSavings.toFixed(2)} / month
          </p>

          <p className="text-xs text-gray-400 mt-2">
            {alternative.reason}
          </p>
        </div>
      ))
    ) : (
      <p className="text-gray-400">
        No cheaper alternatives available for this quality requirement.
      </p>
    )}
  </div>
))}


            {result.results.map((item, index) => (
              <div
                key={index}
                className="flex justify-between border-b border-white/10 py-4"
              >
                <span>{item.model}</span>
                <span className="font-semibold">
                  ${Number(item.currentMonthlyCost ?? 0).toFixed(2)}
                </span>
              </div>
            ))}

            <p className="text-sm text-gray-400 mt-6">
              {result.note}
            </p>

          </div>
        )}

        <p className="text-center text-gray-500 text-sm mt-6">
          Your workload details are saved in this browser.
        </p>

      </section>
    </main>
  );
}


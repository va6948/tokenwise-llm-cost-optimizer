
export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d1b] text-white">
      
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 md:px-16 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-tight">
          Token<span className="text-violet-400">Wise</span>
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#features" className="hover:text-violet-400">Features</a>
          <a href="#how-it-works" className="hover:text-violet-400">How it works</a>
          <a href="#about" className="hover:text-violet-400">About</a>
        </div>

        <a
          href="/workload"
          className="rounded-lg bg-violet-600 px-5 py-3 font-semibold hover:bg-violet-500"
        >
          Get Started →
        </a>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 py-24 text-center">
        <div className="inline-block rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300 mb-8">
          ✨ Smart AI API Cost Optimization
        </div>

        <h2 className="mx-auto max-w-4xl text-4xl md:text-6xl font-extrabold leading-tight">
          Reduce Your LLM API Costs.
          <span className="block text-violet-400 mt-3">
            Without Sacrificing Quality.
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-400 leading-8">
          Analyze your AI workload, discover cheaper AI models,
          and find opportunities to save money on your LLM API bills.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/workload"
            className="rounded-xl bg-violet-600 px-8 py-4 font-bold hover:bg-violet-500 transition"
          >
            Analyze My AI Costs →
          </a>

          <a
            href="#features"
            className="rounded-xl border border-white/20 px-8 py-4 font-semibold hover:bg-white/10 transition"
          >
            Explore Features
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          Free to use · No login required · Instant cost analysis
        </p>
      </section>

      {/* Statistics */}
      <section className="mx-6 md:mx-16 grid grid-cols-1 md:grid-cols-3 gap-5 mb-24">
        {[
          ["6+", "AI Providers Supported"],
          ["100%", "Transparent Calculations"],
          ["24/7", "Cost Optimization Insights"],
        ].map((item) => (
          <div
            key={item[1]}
            className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center"
          >
            <h3 className="text-3xl font-bold text-violet-400">
              {item[0]}
            </h3>
            <p className="mt-3 text-gray-400">{item[1]}</p>
          </div>
        ))}
      </section>

      {/* Features */}
      <section id="features" className="px-6 md:px-16 py-20 bg-[#0c1325]">
        <div className="text-center mb-14">
          <p className="text-violet-400 font-semibold">OUR FEATURES</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            Smarter AI. Lower Costs.
          </h2>
          <p className="mt-4 text-gray-400">
            Everything you need to optimize your LLM spending.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              icon: "🤖",
              title: "AI Workload Analysis",
              description:
                "Describe your AI workload in plain English and convert it into structured usage information."
            },
            {
              icon: "💰",
              title: "Cost Optimization",
              description:
                "Calculate your current API expenses and discover opportunities to reduce costs."
            },
            {
              icon: "📊",
              title: "Model Comparison",
              description:
                "Compare different AI models based on pricing, quality requirements, and task suitability."
            },
            {
              icon: "⚡",
              title: "Smart Routing",
              description:
                "Explore routing strategies that send simpler requests to less expensive models."
            },
            {
              icon: "📉",
              title: "Savings Calculator",
              description:
                "Understand your potential monthly and annual savings with detailed cost breakdowns."
            },
            {
              icon: "🔗",
              title: "Shareable Reports",
              description:
                "Save your optimization results and share your reports through a public link."
            }
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 hover:border-violet-400/60 transition"
            >
              <div className="text-4xl mb-5">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 md:px-16 py-24 text-center">
        <p className="text-violet-400 font-semibold">SIMPLE PROCESS</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-14">
          How TokenWise Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            ["01", "Enter Your Workload", "Provide your AI model, token usage, and task details."],
            ["02", "Analyze Your Costs", "Our deterministic cost engine compares pricing and optimization opportunities."],
            ["03", "Discover Your Savings", "Get model recommendations and a detailed savings report."]
          ].map((step) => (
            <div key={step[0]}>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20 text-2xl font-bold text-violet-400">
                {step[0]}
              </div>
              <h3 className="text-xl font-bold mt-6">{step[1]}</h3>
              <p className="mt-3 text-gray-400 leading-7">{step[2]}</p>
            </div>
          ))}
        </div>

        <a
          href="#features"
          className="inline-block mt-14 rounded-xl bg-violet-600 px-9 py-4 font-bold hover:bg-violet-500"
        >
          Explore Optimization Features →
        </a>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-white/10 px-6 md:px-16 py-8 text-center text-gray-500">
        <p className="text-lg font-bold text-white">
          Token<span className="text-violet-400">Wise</span>
        </p>
        <p className="mt-3 text-sm">
          Intelligent LLM Cost Optimization Platform
        </p>
        <p className="mt-4 text-xs">
          © 2026 TokenWise. Built for smarter AI spending.
        </p>
      </footer>

    </main>
  );
}

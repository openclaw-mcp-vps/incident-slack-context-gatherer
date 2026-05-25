export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 flex flex-col gap-20">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <div className="inline-block mx-auto bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest">
          Incident Response Tool
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
          Gather incident context from{" "}
          <span className="text-[#58a6ff]">Slack automatically</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          Connect to your Slack workspace, monitor incident channels, and let AI extract decisions, links, and key messages into clean downloadable reports — automatically.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $49/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn more
          </a>
        </div>
        <ul className="flex flex-wrap justify-center gap-4 text-sm text-[#8b949e] mt-2">
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> Slack OAuth integration</li>
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> AI-structured reports</li>
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> Instant PDF export</li>
          <li className="flex items-center gap-1"><span className="text-[#58a6ff]">✓</span> No data stored</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center gap-6">
        <h2 className="text-2xl font-bold text-white">Simple pricing</h2>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#30363d] rounded-2xl p-8 flex flex-col gap-5">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">$49</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm">Everything you need to stop losing incident context forever.</p>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {[
              "Unlimited incident channels",
              "AI context extraction",
              "PDF & Markdown export",
              "Slack OAuth — 1 workspace",
              "Real-time webhook processing",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="mt-2 bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-center transition-colors"
          >
            Get started
          </a>
          <p className="text-xs text-[#8b949e] text-center">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "How does it connect to Slack?",
              a: "You authorize the app via Slack OAuth. It then listens to your designated incident channels using Slack's Events API and webhooks — no manual copy-pasting required."
            },
            {
              q: "Is my Slack data stored?",
              a: "No. Messages are processed in real-time using serverless functions and immediately structured into reports. We do not persist raw message content on our servers."
            },
            {
              q: "What does the AI extract exactly?",
              a: "The AI identifies key decisions, action items, relevant links, timeline of events, and participants — then formats them into a clean incident report you can download as PDF or Markdown."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-2">
              <h3 className="font-semibold text-white">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] border-t border-[#21262d] pt-8">
        &copy; {new Date().getFullYear()} Incident Slack Context Gatherer. All rights reserved.
      </footer>
    </main>
  );
}

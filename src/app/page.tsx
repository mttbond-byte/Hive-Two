"use client";

import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

export default function HomePage() {
  const router = useRouter();

  function handleStartChat() {
    const id = uuidv4();
    router.push(`/agent?conversationId=${id}`);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-accent-dim/30 pulse-glow flex items-center justify-center">
            <span className="text-accent text-sm font-bold">H</span>
          </div>
          <span className="text-lg font-semibold">Hivemind</span>
        </div>
        <button
          onClick={handleStartChat}
          className="px-4 py-2 rounded-lg bg-accent-dim hover:bg-accent-dim/80
            text-white text-sm font-medium transition-colors cursor-pointer"
        >
          Launch Agent
        </button>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-2xl">
          <div className="w-20 h-20 rounded-full bg-accent-dim/20 pulse-glow flex items-center justify-center mx-auto mb-8">
            <span className="text-accent text-3xl font-bold">H</span>
          </div>

          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-4">
            Crypto Marketing Intelligence
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
            ChatGPT scrapes.
            <br />
            <span className="text-accent">Hivemind strategizes.</span>
          </h1>

          <p className="text-lg text-muted mb-10 max-w-lg mx-auto leading-relaxed">
            Your 24/7 on-demand marketing partner. Trained on $5M+ of DAO
            output — GTM playbooks, growth frameworks, case studies, and
            insights that actually work in the wild.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartChat}
              className="px-8 py-3 rounded-xl bg-accent-dim hover:bg-accent-dim/80
                text-white font-medium transition-all
                shadow-lg shadow-accent-dim/20 hover:shadow-accent-dim/40
                cursor-pointer"
            >
              Start a conversation
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20">
            {[
              {
                title: "Strategic Playbooks",
                desc: "Access battle-tested GTM frameworks and launch strategies from real crypto campaigns.",
              },
              {
                title: "Narrative Design",
                desc: "Craft compelling positioning and narratives that resonate with crypto-native audiences.",
              },
              {
                title: "Growth Intelligence",
                desc: "Data-driven community building, KOL strategies, and campaign optimization.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-border bg-surface hover:bg-surface-hover transition-colors text-left"
              >
                <h3 className="text-sm font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 mb-8 text-center">
          <p className="text-xs text-muted">
            Built by{" "}
            <span className="text-foreground font-medium">Myosin</span> — a
            global DAO of top-tier crypto marketers
          </p>
        </footer>
      </main>
    </div>
  );
}

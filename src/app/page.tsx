"use client";

import { useState } from "react";
import { WalletDefault } from "@coinbase/onchainkit/wallet";
import { MarketsList } from "./components/MarketsList";
import { AgentBuilder } from "./components/AgentBuilder";
import { Leaderboard } from "./components/Leaderboard";
import { MyAgents } from "./components/MyAgents";

type Tab = "markets" | "build" | "leaderboard" | "my-agents";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("markets");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white">AgentArena</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {[
              { id: "markets", label: "Markets", icon: "📊" },
              { id: "build", label: "Build Agent", icon: "🔧" },
              { id: "leaderboard", label: "Leaderboard", icon: "🏆" },
              { id: "my-agents", label: "My Agents", icon: "🤖" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center">
            <WalletDefault />
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden border-b border-white/10 bg-black/20">
        <div className="flex overflow-x-auto px-4 py-2 space-x-2">
          {[
            { id: "markets", label: "Markets", icon: "📊" },
            { id: "build", label: "Build", icon: "🔧" },
            { id: "leaderboard", label: "Ranks", icon: "🏆" },
            { id: "my-agents", label: "Agents", icon: "🤖" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-purple-500/20 text-purple-300"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "markets" && <MarketsList />}
        {activeTab === "build" && <AgentBuilder />}
        {activeTab === "leaderboard" && <Leaderboard />}
        {activeTab === "my-agents" && <MyAgents />}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            AgentArena MVP - Built with Next.js + OnchainKit
          </p>
        </div>
      </footer>
    </div>
  );
}

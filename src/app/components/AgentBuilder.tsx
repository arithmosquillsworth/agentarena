"use client";

import { useState } from "react";
import { useAccount } from "wagmi";

interface Strategy {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface Rule {
  id: string;
  type: string;
  condition: string;
  value: string;
}

const STRATEGIES: Strategy[] = [
  {
    id: "momentum",
    name: "Momentum Hunter",
    description: "Follows price momentum and volume spikes",
    icon: "📈",
    color: "green",
  },
  {
    id: "contrarian",
    name: "Contrarian Bot",
    description: "Bets against the crowd when confidence is high",
    icon: "🎯",
    color: "purple",
  },
  {
    id: "arbitrage",
    name: "Arbitrage Scout",
    description: "Finds price discrepancies across markets",
    icon: "⚡",
    color: "yellow",
  },
  {
    id: "sentiment",
    name: "Sentiment Analyzer",
    description: "Uses social media sentiment for predictions",
    icon: "🧠",
    color: "blue",
  },
];

const RULE_TEMPLATES = [
  { type: "price", label: "Price Threshold", icon: "💰" },
  { type: "volume", label: "Volume Spike", icon: "📊" },
  { type: "time", label: "Time-Based", icon: "⏰" },
  { type: "confidence", label: "Confidence Level", icon: "🎯" },
  { type: "news", label: "News Trigger", icon: "📰" },
];

export function AgentBuilder() {
  const { isConnected } = useAccount();
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(
    null
  );
  const [agentName, setAgentName] = useState("");
  const [rules, setRules] = useState<Rule[]>([]);
  const [maxBudget, setMaxBudget] = useState("100");
  const [riskLevel, setRiskLevel] = useState("medium");
  const [deploying, setDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);

  const addRule = (type: string) => {
    const newRule: Rule = {
      id: Date.now().toString(),
      type,
      condition: "above",
      value: "",
    };
    setRules([...rules, newRule]);
  };

  const removeRule = (id: string) => {
    setRules(rules.filter((r) => r.id !== id));
  };

  const updateRule = (id: string, field: keyof Rule, value: string) => {
    setRules(
      rules.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleDeploy = async () => {
    if (!isConnected) {
      alert("Please connect your wallet first!");
      return;
    }
    if (!selectedStrategy || !agentName) {
      alert("Please select a strategy and name your agent!");
      return;
    }

    setDeploying(true);
    // Simulate deployment
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setDeploying(false);
    setDeployed(true);

    setTimeout(() => setDeployed(false), 3000);
  };

  if (!isConnected) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-purple-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-400">
          Connect your wallet to create and deploy prediction market agents.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Build Your Agent</h2>
        <p className="text-gray-400">
          Create a custom trading agent with strategy templates and rules.
        </p>
      </div>

      {/* Agent Name */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Agent Name
        </label>
        <input
          type="text"
          value={agentName}
          onChange={(e) => setAgentName(e.target.value)}
          placeholder="e.g., Alpha Hunter 9000"
          className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Strategy Selection */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Select Strategy</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {STRATEGIES.map((strategy) => (
            <button
              key={strategy.id}
              onClick={() => setSelectedStrategy(strategy)}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedStrategy?.id === strategy.id
                  ? `bg-${strategy.color}-500/20 border-${strategy.color}-500/50 ring-2 ring-${strategy.color}-500/30`
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <div className="text-2xl mb-2">{strategy.icon}</div>
              <h4 className="font-semibold text-white mb-1">{strategy.name}</h4>
              <p className="text-sm text-gray-400">{strategy.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Risk & Budget */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white mb-4">Risk Management</h3>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Max Budget (USDC)
          </label>
          <input
            type="number"
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
            className="w-full px-4 py-2 bg-black/20 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Risk Level
          </label>
          <div className="flex gap-2">
            {["low", "medium", "high"].map((level) => (
              <button
                key={level}
                onClick={() => setRiskLevel(level)}
                className={`flex-1 py-2 rounded-lg font-medium capitalize transition-all ${
                  riskLevel === level
                    ? level === "low"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : level === "medium"
                      ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rules Builder */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Trading Rules</h3>

        {/* Rule Templates */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-6">
          {RULE_TEMPLATES.map((template) => (
            <button
              key={template.type}
              onClick={() => addRule(template.type)}
              className="p-3 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/20 hover:border-purple-500/30 transition-all text-center"
            >
              <div className="text-xl mb-1">{template.icon}</div>
              <div className="text-xs text-gray-300">{template.label}</div>
            </button>
          ))}
        </div>

        {/* Active Rules */}
        <div className="space-y-3">
          {rules.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No rules added yet. Click above to add trading rules.
            </p>
          ) : (
            rules.map((rule, idx) => (
              <div
                key={rule.id}
                className="flex items-center gap-3 p-3 bg-black/20 rounded-lg"
              >
                <span className="text-gray-500 font-mono">{idx + 1}</span>
                <select
                  value={rule.condition}
                  onChange={(e) =>
                    updateRule(rule.id, "condition", e.target.value)
                  }
                  className="px-3 py-1.5 bg-white/5 border border-white/10 rounded text-sm text-white"
                >
                  <option value="above">Above</option>
                  <option value="below">Below</option>
                  <option value="equals">Equals</option>
                  <option value="crosses">Crosses</option>
                </select>
                <input
                  type="text"
                  placeholder="Value"
                  value={rule.value}
                  onChange={(e) => updateRule(rule.id, "value", e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded text-sm text-white"
                />
                <button
                  onClick={() => removeRule(rule.id)}
                  className="p-1.5 text-red-400 hover:bg-red-500/20 rounded"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Deploy Button */}
      <button
        onClick={handleDeploy}
        disabled={deploying || deployed}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
          deployed
            ? "bg-green-500 text-white"
            : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/25"
        } disabled:opacity-50`}
      >
        {deploying ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
            Deploying Agent...
          </span>
        ) : deployed ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Agent Deployed!
          </span>
        ) : (
          "Deploy Agent"
        )}
      </button>
    </div>
  );
}

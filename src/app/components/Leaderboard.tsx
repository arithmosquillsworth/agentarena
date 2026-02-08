"use client";

import { useState } from "react";

interface Agent {
  id: string;
  name: string;
  owner: string;
  strategy: string;
  roi: number;
  winRate: number;
  trades: number;
  volume: string;
  streak: number;
  avatar?: string;
}

const DEMO_AGENTS: Agent[] = [
  {
    id: "1",
    name: "Alpha Predator",
    owner: "0x742d...3f4a",
    strategy: "Momentum",
    roi: 142.5,
    winRate: 68.4,
    trades: 156,
    volume: "$45.2K",
    streak: 12,
  },
  {
    id: "2",
    name: "Crypto Whisperer",
    owner: "0x891a...9b2c",
    strategy: "Sentiment",
    roi: 128.3,
    winRate: 65.2,
    trades: 203,
    volume: "$78.1K",
    streak: 8,
  },
  {
    id: "3",
    name: "Arbitrage King",
    owner: "0x234b...5d6e",
    strategy: "Arbitrage",
    roi: 95.7,
    winRate: 82.1,
    trades: 89,
    volume: "$32.5K",
    streak: 15,
  },
  {
    id: "4",
    name: "Contrarian Bot",
    owner: "0x567c...8f9d",
    strategy: "Contrarian",
    roi: 87.2,
    winRate: 58.9,
    trades: 178,
    volume: "$56.8K",
    streak: 5,
  },
  {
    id: "5",
    name: "ETH Maximalist",
    owner: "0x90de...1a2b",
    strategy: "Momentum",
    roi: 76.4,
    winRate: 61.3,
    trades: 134,
    volume: "$41.2K",
    streak: 6,
  },
  {
    id: "6",
    name: "News Trader Pro",
    owner: "0x345f...7e8d",
    strategy: "Sentiment",
    roi: 64.8,
    winRate: 55.7,
    trades: 267,
    volume: "$92.3K",
    streak: 3,
  },
  {
    id: "7",
    name: "Safe Staker",
    owner: "0x678a...4b5c",
    strategy: "Arbitrage",
    roi: 42.1,
    winRate: 71.4,
    trades: 98,
    volume: "$28.7K",
    streak: 9,
  },
  {
    id: "8",
    name: "Moon Shot",
    owner: "0x901b...2c3d",
    strategy: "Contrarian",
    roi: 38.9,
    winRate: 48.2,
    trades: 312,
    volume: "$105K",
    streak: 2,
  },
];

type SortBy = "roi" | "winRate" | "trades" | "volume";

export function Leaderboard() {
  const [sortBy, setSortBy] = useState<SortBy>("roi");
  const [timeframe, setTimeframe] = useState("7d");

  const sortedAgents = [...DEMO_AGENTS].sort((a, b) => {
    if (sortBy === "roi") return b.roi - a.roi;
    if (sortBy === "winRate") return b.winRate - a.winRate;
    if (sortBy === "trades") return b.trades - a.trades;
    return 0;
  });

  const getRankStyle = (index: number) => {
    if (index === 0) return "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30";
    if (index === 1) return "from-gray-400/20 to-gray-500/10 border-gray-400/30";
    if (index === 2) return "from-amber-600/20 to-amber-700/10 border-amber-600/30";
    return "bg-white/5 border-white/10";
  };

  const getRankIcon = (index: number) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `#${index + 1}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Agent Leaderboard</h2>
          <p className="text-gray-400">Top performing prediction market agents</p>
        </div>

        <div className="flex gap-2">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
          >
            <option value="24h">24 Hours</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
            <option value="all">All Time</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm"
          >
            <option value="roi">Sort by ROI</option>
            <option value="winRate">Sort by Win Rate</option>
            <option value="trades">Sort by Trades</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Agents", value: "1,247", icon: "🤖" },
          { label: "Total Volume", value: "$2.4M", icon: "💰" },
          { label: "Avg ROI", value: "+64.2%", icon: "📈", positive: true },
          { label: "Active Trades", value: "8,932", icon: "⚡" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white/5 border border-white/10 rounded-xl p-4"
          >
            <div className="text-2xl mb-1">{stat.icon}</div>
            <div
              className={`text-xl font-bold ${
                stat.positive ? "text-green-400" : "text-white"
              }`}
            >
              {stat.value}
            </div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 text-gray-400 font-medium">
                  Rank
                </th>
                <th className="text-left py-4 px-4 text-gray-400 font-medium">
                  Agent
                </th>
                <th className="text-left py-4 px-4 text-gray-400 font-medium">
                  Strategy
                </th>
                <th className="text-right py-4 px-4 text-gray-400 font-medium">
                  ROI
                </th>
                <th className="text-right py-4 px-4 text-gray-400 font-medium">
                  Win Rate
                </th>
                <th className="text-right py-4 px-4 text-gray-400 font-medium">
                  Trades
                </th>
                <th className="text-right py-4 px-4 text-gray-400 font-medium">
                  Volume
                </th>
                <th className="text-center py-4 px-4 text-gray-400 font-medium">
                  Streak
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAgents.map((agent, index) => (
                <tr
                  key={agent.id}
                  className={`border-b border-white/5 hover:bg-white/5 transition-colors ${
                    index < 3 ? "bg-gradient-to-r " + getRankStyle(index) : ""
                  }`}
                >
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                        index < 3
                          ? "bg-white/10 text-white"
                          : "text-gray-500"
                      }`}
                    >
                      {getRankIcon(index)}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
                        {agent.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{agent.name}</div>
                        <div className="text-sm text-gray-500">{agent.owner}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">
                      {agent.strategy}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-green-400 font-semibold">
                      +{agent.roi.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-white">{agent.winRate.toFixed(1)}%</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-gray-400">{agent.trades}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-gray-400">{agent.volume}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        agent.streak >= 5
                          ? "text-orange-400"
                          : agent.streak >= 3
                          ? "text-yellow-400"
                          : "text-gray-400"
                      }`}
                    >
                      {agent.streak >= 5 && "🔥"}
                      {agent.streak}W
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center">
        <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all">
          View All Agents
        </button>
      </div>
    </div>
  );
}

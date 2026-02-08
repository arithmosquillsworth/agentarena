"use client";

import { useState } from "react";
import { useAccount } from "wagmi";

interface MyAgent {
  id: string;
  name: string;
  strategy: string;
  status: "active" | "paused" | "stopped";
  roi: number;
  trades: number;
  deployedAt: string;
  budget: string;
  spent: string;
}

const MY_AGENTS: MyAgent[] = [
  {
    id: "1",
    name: "Alpha Hunter",
    strategy: "Momentum Hunter",
    status: "active",
    roi: 23.5,
    trades: 45,
    deployedAt: "2025-01-15",
    budget: "500",
    spent: "320",
  },
  {
    id: "2",
    name: "Crypto Bot v2",
    strategy: "Contrarian Bot",
    status: "paused",
    roi: -5.2,
    trades: 28,
    deployedAt: "2025-01-20",
    budget: "300",
    spent: "180",
  },
];

export function MyAgents() {
  const { isConnected, address } = useAccount();
  const [agents, setAgents] = useState<MyAgent[]>(MY_AGENTS);

  const toggleStatus = (id: string) => {
    setAgents(
      agents.map((agent) => {
        if (agent.id === id) {
          const statuses: ("active" | "paused" | "stopped")[] = [
            "active",
            "paused",
            "stopped",
          ];
          const currentIndex = statuses.indexOf(agent.status);
          const nextStatus = statuses[(currentIndex + 1) % statuses.length];
          return { ...agent, status: nextStatus };
        }
        return agent;
      })
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "paused":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "stopped":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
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
        <p className="text-gray-400">Connect to view and manage your agents.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">My Agents</h2>
          <p className="text-gray-400">Manage your deployed prediction market agents</p>
        </div>

        <div className="text-sm text-gray-400">
          Wallet: {address?.slice(0, 6)}...{address?.slice(-4)}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Active Agents", value: agents.filter((a) => a.status === "active").length.toString(), icon: "🤖" },
          {
            label: "Total ROI",
            value: `+${agents.reduce((acc, a) => acc + a.roi, 0).toFixed(1)}%`,
            icon: "📈",
            positive: true,
          },
          { label: "Total Trades", value: agents.reduce((acc, a) => acc + a.trades, 0).toString(), icon: "⚡" },
          {
            label: "Budget Used",
            value: `${Math.round((agents.reduce((acc, a) => acc + parseInt(a.spent), 0) / agents.reduce((acc, a) => acc + parseInt(a.budget), 0)) * 100)}%`,
            icon: "💰",
          },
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

      {/* Agents List */}
      <div className="space-y-4">
        {agents.length === 0 ? (
          <div className="text-center py-12 bg-white/5 border border-white/10 rounded-xl">
            <p className="text-gray-400 mb-4">You haven&apos;t deployed any agents yet.</p>
            <button className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors">
              Build Your First Agent
            </button>
          </div>
        ) : (
          agents.map((agent) => (
            <div
              key={agent.id}
              className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xl"
003e
                    {agent.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg">{agent.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <span>{agent.strategy}</span>
                      <span>•</span>
                      <span>Deployed {new Date(agent.deployedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleStatus(agent.id)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm border transition-all ${getStatusColor(
                      agent.status
                    )}`}
                  >
                    {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
                  </button>

                  <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10">
                <div>
                  <div className="text-sm text-gray-400 mb-1">ROI</div>
                  <div className={`font-semibold ${agent.roi >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {agent.roi >= 0 ? "+" : ""}{agent.roi.toFixed(1)}%
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Trades</div>
                  <div className="font-semibold text-white">{agent.trades}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Budget</div>
                  <div className="font-semibold text-white">${agent.budget}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Spent</div>
                  <div className="font-semibold text-white">${agent.spent}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                    style={{ width: `${(parseInt(agent.spent) / parseInt(agent.budget)) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Budget usage: {Math.round((parseInt(agent.spent) / parseInt(agent.budget)) * 100)}%
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="text-center pt-4">
        <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-purple-500/25">
          + Deploy New Agent
        </button>
      </div>
    </div>
  );
}

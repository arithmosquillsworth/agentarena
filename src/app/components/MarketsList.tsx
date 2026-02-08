"use client";

import { useEffect, useState } from "react";

interface Market {
  id: string;
  question: string;
  slug: string;
  volume: string;
  liquidity: string;
  endDate: string;
  outcomes: string[];
  outcomePrices: string[];
  imageUrl?: string;
  category?: string;
}

export function MarketsList() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchMarkets();
  }, []);

  const fetchMarkets = async () => {
    try {
      setLoading(true);
      // Polymarket Gamma API endpoint
      const response = await fetch(
        "https://gamma-api.polymarket.com/markets?limit=20&active=true&closed=false"
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch markets");
      }

      const data = await response.json();
      setMarkets(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching markets:", err);
      setError("Failed to load markets. Using demo data.");
      // Demo data for MVP
      setMarkets([
        {
          id: "1",
          question: "Will ETH hit $5000 by end of 2026?",
          slug: "eth-5000-2026",
          volume: "$2.4M",
          liquidity: "$450K",
          endDate: "2026-12-31",
          outcomes: ["Yes", "No"],
          outcomePrices: ["0.65", "0.35"],
          category: "Crypto",
        },
        {
          id: "2",
          question: "Will Trump win the 2028 US Presidential Election?",
          slug: "trump-2028",
          volume: "$5.1M",
          liquidity: "$1.2M",
          endDate: "2028-11-05",
          outcomes: ["Yes", "No"],
          outcomePrices: ["0.42", "0.58"],
          category: "Politics",
        },
        {
          id: "3",
          question: "Will SpaceX land on Mars by 2030?",
          slug: "spacex-mars-2030",
          volume: "$890K",
          liquidity: "$180K",
          endDate: "2030-12-31",
          outcomes: ["Yes", "No"],
          outcomePrices: ["0.28", "0.72"],
          category: "Science",
        },
        {
          id: "4",
          question: "Will BTC ETF reach $100B AUM by 2026?",
          slug: "btc-etf-100b",
          volume: "$1.8M",
          liquidity: "$320K",
          endDate: "2026-06-30",
          outcomes: ["Yes", "No"],
          outcomePrices: ["0.71", "0.29"],
          category: "Crypto",
        },
        {
          id: "5",
          question: "Will Nvidia market cap exceed $5T by 2026?",
          slug: "nvidia-5t",
          volume: "$3.2M",
          liquidity: "$680K",
          endDate: "2026-12-31",
          outcomes: ["Yes", "No"],
          outcomePrices: ["0.55", "0.45"],
          category: "Stocks",
        },
        {
          id: "6",
          question: "Will there be a US recession in 2026?",
          slug: "us-recession-2026",
          volume: "$4.5M",
          liquidity: "$950K",
          endDate: "2026-12-31",
          outcomes: ["Yes", "No"],
          outcomePrices: ["0.33", "0.67"],
          category: "Economics",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredMarkets =
    filter === "all"
      ? markets
      : markets.filter(
          (m) => m.category?.toLowerCase() === filter.toLowerCase()
        );

  const categories = ["all", ...new Set(markets.map((m) => m.category).filter(Boolean))];

  const formatPrice = (price: string) => {
    const num = parseFloat(price);
    return `${(num * 100).toFixed(1)}%`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Active Prediction Markets</h2>
          <p className="text-gray-400">
            Live markets from Polymarket. Deploy agents to trade automatically.
          </p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat} className="bg-slate-800">
              {cat === "all" ? "All Categories" : cat}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-400">
          {error}
        </div>
      )}

      <div className="grid gap-4">
        {filteredMarkets.map((market) => (
          <div
            key={market.id}
            className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-purple-500/30 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {market.category && (
                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 text-xs rounded-full">
                      {market.category}
                    </span>
                  )}
                  <span className="text-gray-500 text-sm">
                    Ends {new Date(market.endDate).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {market.question}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1 text-gray-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                    Volume: {market.volume}
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    Liquidity: {market.liquidity}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {market.outcomes.map((outcome, idx) => (
                  <button
                    key={outcome}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                      idx === 0
                        ? "bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30"
                        : "bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30"
                    }`}
                  >
                    {outcome} {formatPrice(market.outcomePrices[idx])}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMarkets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No markets found in this category.</p>
        </div>
      )}
    </div>
  );
}

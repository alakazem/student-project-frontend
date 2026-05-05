import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

// Sample data for recent trades
const recentTrades = [
  {
    id: 1,
    type: "buy",
    crypto: "Bitcoin",
    symbol: "BTC",
    amount: 0.05,
    price: 68245.32,
    total: 3412.27,
    date: "2024-01-15",
    status: "completed",
  },
  {
    id: 2,
    type: "sell",
    crypto: "Ethereum",
    symbol: "ETH",
    amount: 1.5,
    price: 3545.67,
    total: 5318.51,
    date: "2024-01-14",
    status: "completed",
  },
  {
    id: 3,
    type: "buy",
    crypto: "Solana",
    symbol: "SOL",
    amount: 25,
    price: 169.72,
    total: 4243.00,
    date: "2024-01-13",
    status: "completed",
  },
  {
    id: 4,
    type: "buy",
    crypto: "Cardano",
    symbol: "ADA",
    amount: 5000,
    price: 0.452,
    total: 2260.00,
    date: "2024-01-12",
    status: "completed",
  },
  {
    id: 5,
    type: "sell",
    crypto: "Dogecoin",
    symbol: "DOGE",
    amount: 10000,
    price: 0.0834,
    total: 834.00,
    date: "2024-01-11",
    status: "completed",
  },
];

// Portfolio holdings
const portfolioHoldings = [
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    amount: 0.5234,
    value: 35720.45,
    change24h: 2.15,
    allocation: 45,
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    amount: 4.2,
    value: 14891.81,
    change24h: 1.42,
    allocation: 19,
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    amount: 45,
    value: 7637.40,
    change24h: 5.73,
    allocation: 10,
  },
  {
    id: "usd-coin",
    symbol: "USDC",
    name: "USD Coin",
    amount: 5000,
    value: 5000.00,
    change24h: 0.0,
    allocation: 6,
  },
  {
    id: "cardano",
    symbol: "ADA",
    name: "Cardano",
    amount: 8500,
    value: 3842.00,
    change24h: -1.23,
    allocation: 5,
  },
  {
    id: "ripple",
    symbol: "XRP",
    name: "XRP",
    amount: 12000,
    value: 6276.00,
    change24h: 0.87,
    allocation: 8,
  },
  {
    id: "other",
    symbol: "OTHER",
    name: "Other",
    amount: 0,
    value: 8282.34,
    change24h: 0,
    allocation: 7,
  },
];

// Market stats
const marketStats = {
  totalValue: 79650.00,
  change24h: 1845.32,
  changePercent: 2.37,
  totalTrades: 156,
  totalProfit: 12450.00,
};

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function Dashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [cryptoForm, setCryptoForm] = useState({
    name: "",
    symbol: "",
    price: "",
    image: "",
    change24h: ""
  });
  const [isAddingCrypto, setIsAddingCrypto] = useState(false);
  const [addCryptoError, setAddCryptoError] = useState("");
  const [addCryptoSuccess, setAddCryptoSuccess] = useState("");

  const handleCryptoFormChange = (e) => {
    const { name, value } = e.target;
    setCryptoForm(prev => ({ ...prev, [name]: value }));
    if (addCryptoError) setAddCryptoError("");
    if (addCryptoSuccess) setAddCryptoSuccess("");
  };

  const handleAddCrypto = async (e) => {
    e.preventDefault();
    setIsAddingCrypto(true);
    setAddCryptoError("");
    setAddCryptoSuccess("");

    try {
      await api.createCrypto(localStorage.getItem("token"), cryptoForm);
      setAddCryptoSuccess("Cryptocurrency added successfully!");
      setCryptoForm({
        name: "",
        symbol: "",
        price: "",
        image: "",
        change24h: ""
      });
    } catch (error) {
      setAddCryptoError(error.message || "Failed to add cryptocurrency");
    } finally {
      setIsAddingCrypto(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-white border-b border-[#e2e8f0]">
        <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-[#111827]">Dashboard</h1>
              <p className="mt-1 text-[14px] text-[#6b7280]">
                Welcome back, {user?.name || "User"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-lg bg-[#1652f0] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#0c46df]">
                Buy Crypto
              </button>
              <button className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2 text-[14px] font-semibold text-[#111827] hover:bg-[#f4f7fc]">
                Sell
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Balance */}
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#6b7280]">Total Balance</span>
              <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[12px] font-medium text-[#059669]">
                +{marketStats.changePercent}%
              </span>
            </div>
            <div className="mt-2 text-2xl font-semibold text-[#111827]">
              {formatCurrency(marketStats.totalValue)}
            </div>
            <div className="mt-1 text-[13px] text-[#059669]">
              +{formatCurrency(marketStats.change24h)} today
            </div>
          </div>

          {/* Total Trades */}
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
            <span className="text-[13px] font-medium text-[#6b7280]">Total Trades</span>
            <div className="mt-2 text-2xl font-semibold text-[#111827]">
              {marketStats.totalTrades}
            </div>
            <div className="mt-1 text-[13px] text-[#6b7280]">
              All time
            </div>
          </div>

          {/* Total Profit */}
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
            <span className="text-[13px] font-medium text-[#6b7280]">Total Profit</span>
            <div className="mt-2 text-2xl font-semibold text-[#059669]">
              {formatCurrency(marketStats.totalProfit)}
            </div>
            <div className="mt-1 text-[13px] text-[#6b7280]">
              Unrealized P&L
            </div>
          </div>

          {/* Pending Orders */}
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
            <span className="text-[13px] font-medium text-[#6b7280]">Pending Orders</span>
            <div className="mt-2 text-2xl font-semibold text-[#111827]">0</div>
            <div className="mt-1 text-[13px] text-[#6b7280]">
              No active orders
            </div>
          </div>
        </div>

        {/* Add Cryptocurrency Form */}
        <div className="mb-6 rounded-xl border border-[#e2e8f0] bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold text-[#111827]">Add New Cryptocurrency</h2>
          
          {addCryptoSuccess && (
            <div className="mb-4 rounded-lg bg-green-50 border border-green-200 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">{addCryptoSuccess}</p>
                </div>
              </div>
            </div>
          )}

          {addCryptoError && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-red-800">{addCryptoError}</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleAddCrypto} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-[#111827] mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={cryptoForm.name}
                onChange={handleCryptoFormChange}
                placeholder="Bitcoin"
                required
                className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm focus:border-[#1652f0] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111827] mb-2">
                Symbol
              </label>
              <input
                type="text"
                name="symbol"
                value={cryptoForm.symbol}
                onChange={handleCryptoFormChange}
                placeholder="BTC"
                required
                className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm focus:border-[#1652f0] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111827] mb-2">
                Price
              </label>
              <input
                type="number"
                name="price"
                value={cryptoForm.price}
                onChange={handleCryptoFormChange}
                placeholder="45000.00"
                step="0.01"
                min="0"
                required
                className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm focus:border-[#1652f0] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111827] mb-2">
                Image URL
              </label>
              <input
                type="url"
                name="image"
                value={cryptoForm.image}
                onChange={handleCryptoFormChange}
                placeholder="https://example.com/bitcoin.png"
                required
                className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm focus:border-[#1652f0] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#111827] mb-2">
                24h Change (%)
              </label>
              <input
                type="number"
                name="change24h"
                value={cryptoForm.change24h}
                onChange={handleCryptoFormChange}
                placeholder="2.5"
                step="0.01"
                className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm focus:border-[#1652f0] focus:outline-none"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={isAddingCrypto}
                className="w-full rounded-lg bg-[#1652f0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0c46df] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAddingCrypto ? "Adding..." : "Add Cryptocurrency"}
              </button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Portfolio Chart Section */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[16px] font-semibold text-[#111827]">Portfolio</h2>
                <div className="flex gap-2">
                  <button className="rounded-lg bg-[#f4f7fc] px-3 py-1.5 text-[13px] font-medium text-[#111827]">
                    1D
                  </button>
                  <button className="rounded-lg bg-[#f4f7fc] px-3 py-1.5 text-[13px] font-medium text-[#111827]">
                    1W
                  </button>
                  <button className="rounded-lg bg-[#1652f0] px-3 py-1.5 text-[13px] font-medium text-white">
                    1M
                  </button>
                  <button className="rounded-lg bg-[#f4f7fc] px-3 py-1.5 text-[13px] font-medium text-[#111827]">
                    1Y
                  </button>
                  <button className="rounded-lg bg-[#f4f7fc] px-3 py-1.5 text-[13px] font-medium text-[#111827]">
                    All
                  </button>
                </div>
              </div>
              
              {/* Simple bar representation of portfolio */}
              <div className="h-48 flex items-end gap-2">
                {portfolioHoldings.slice(0, 6).map((holding) => (
                  <div key={holding.id} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-[#1652f0] rounded-t-lg"
                      style={{ height: `${holding.allocation * 3}px` }}
                    />
                    <span className="mt-2 text-[11px] text-[#6b7280]">{holding.symbol}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Holdings Table */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white overflow-hidden">
              <div className="border-b border-[#e2e8f0] px-5 py-4">
                <h2 className="text-[16px] font-semibold text-[#111827]">Your Assets</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#f8fafc]">
                    <tr>
                      <th className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Asset
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Amount
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Value
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        24h
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Allocation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {portfolioHoldings.map((holding) => (
                      <tr key={holding.id} className="hover:bg-[#f8fafc]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f7fc] text-[14px] font-semibold text-[#1652f0]">
                              {holding.symbol.charAt(0)}
                            </div>
                            <div>
                              <div className="text-[15px] font-semibold text-[#111827]">
                                {holding.name}
                              </div>
                              <div className="text-[12px] text-[#6b7280]">
                                {holding.symbol}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] text-[#111827]">
                          {holding.amount.toLocaleString()}
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] font-semibold text-[#111827]">
                          {formatCurrency(holding.value)}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[13px] font-medium ${
                              holding.change24h >= 0
                                ? "bg-[#ecfdf5] text-[#059669]"
                                : "bg-[#fef2f2] text-[#dc2626]"
                            }`}
                          >
                            {holding.change24h >= 0 ? "+" : ""}
                            {holding.change24h}%
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] text-[#6b7280]">
                          {holding.allocation}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Trades */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#e2e8f0] px-5 py-4">
                <h2 className="text-[16px] font-semibold text-[#111827]">Recent Trades</h2>
                <button className="text-[14px] font-medium text-[#1652f0] hover:text-[#0c46df]">
                  View all
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#f8fafc]">
                    <tr>
                      <th className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Type
                      </th>
                      <th className="px-5 py-3 text-left text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Asset
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Amount
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Price
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Total
                      </th>
                      <th className="px-5 py-3 text-right text-[12px] font-medium uppercase tracking-wider text-[#6b7280]">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e8f0]">
                    {recentTrades.map((trade) => (
                      <tr key={trade.id} className="hover:bg-[#f8fafc]">
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-medium ${
                              trade.type === "buy"
                                ? "bg-[#ecfdf5] text-[#059669]"
                                : "bg-[#fef2f2] text-[#dc2626]"
                            }`}
                          >
                            {trade.type === "buy" ? "Buy" : "Sell"}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="text-[14px] font-semibold text-[#111827]">
                            {trade.crypto}
                          </div>
                          <div className="text-[12px] text-[#6b7280]">
                            {trade.symbol}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] text-[#111827]">
                          {trade.amount.toLocaleString()}
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] text-[#111827]">
                          {formatCurrency(trade.price)}
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] font-semibold text-[#111827]">
                          {formatCurrency(trade.total)}
                        </td>
                        <td className="px-5 py-4 text-right text-[14px] text-[#6b7280]">
                          {trade.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Profile Card */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1652f0] text-xl font-semibold text-white">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="flex-1">
                  <div className="text-[16px] font-semibold text-[#111827]">
                    {user?.name || "User"}
                  </div>
                  <div className="text-[13px] text-[#6b7280]">
                    {user?.email || "user@example.com"}
                  </div>
                </div>
                <button className="rounded-lg p-2 text-[#6b7280] hover:bg-[#f4f7fc]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
              
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#f8fafc] p-3">
                  <div className="text-[12px] text-[#6b7280]">Verified</div>
                  <div className="text-[14px] font-semibold text-[#059669]">Yes</div>
                </div>
                <div className="rounded-lg bg-[#f8fafc] p-3">
                  <div className="text-[12px] text-[#6b7280]">Member since</div>
                  <div className="text-[14px] font-semibold text-[#111827]">2024</div>
                </div>
              </div>

              <button 
                onClick={logout}
                className="mt-4 w-full rounded-lg border border-[#e2e8f0] py-2 text-[14px] font-medium text-[#111827] hover:bg-[#f4f7fc]"
              >
                Sign Out
              </button>
            </div>

            {/* Quick Actions */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
              <h3 className="mb-4 text-[16px] font-semibold text-[#111827]">Quick Actions</h3>
              <div className="space-y-2">
                <Link
                  to="/buy-sell"
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#f4f7fc]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ecfdf5]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#059669]" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                  <span className="text-[14px] font-medium text-[#111827]">Buy Crypto</span>
                </Link>
                <Link
                  to="/wallet"
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#f4f7fc]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f7fc]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#1652f0]" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                      <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                    </svg>
                  </div>
                  <span className="text-[14px] font-medium text-[#111827]">Wallet</span>
                </Link>
                <Link
                  to="/earn"
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#f4f7fc]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fef3c7]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <span className="text-[14px] font-medium text-[#111827]">Earn Rewards</span>
                </Link>
                <Link
                  to="/nfts"
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-[#f4f7fc]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fce7f3]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#db2777]" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                  </div>
                  <span className="text-[14px] font-medium text-[#111827]">NFTs</span>
                </Link>
              </div>
            </div>

            {/* Market News */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-5">
              <h3 className="mb-4 text-[16px] font-semibold text-[#111827]">Market News</h3>
              <div className="space-y-4">
                <div className="border-b border-[#e2e8f0] pb-3 last:border-0">
                  <div className="text-[13px] text-[#6b7280]">Today</div>
                  <div className="mt-1 text-[14px] font-medium text-[#111827] hover:text-[#1652f0]">
                    Bitcoin reaches new highs as institutional interest grows
                  </div>
                </div>
                <div className="border-b border-[#e2e8f0] pb-3 last:border-0">
                  <div className="text-[13px] text-[#6b7280]">Yesterday</div>
                  <div className="mt-1 text-[14px] font-medium text-[#111827] hover:text-[#1652f0]">
                    Ethereum upgrade brings new staking rewards
                  </div>
                </div>
                <div className="border-b border-[#e2e8f0] pb-3 last:border-0">
                  <div className="text-[13px] text-[#6b7280]">Jan 13</div>
                  <div className="mt-1 text-[14px] font-medium text-[#111827] hover:text-[#1652f0]">
                    Solana network sees record transaction volume
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

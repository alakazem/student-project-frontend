import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

const categories = [
  { id: "all", label: "All" },
  { id: "gainers", label: "Gainers" },
  { id: "new", label: "New" },
];

function formatPrice(price) {
  if (price >= 1000) return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `$${price.toFixed(4)}`;
}

function Explore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("price");
  const [cryptos, setCryptos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch crypto data based on active category
  useEffect(() => {
    const fetchCryptos = async () => {
      setIsLoading(true);
      setError("");
      try {
        let data;
        switch (activeCategory) {
          case "gainers":
            data = await api.getTopGainers(50);
            break;
          case "new":
            data = await api.getNewListings(50);
            break;
          case "all":
          default:
            data = await api.getAllCryptos();
        }
        setCryptos(data.data || []);
      } catch (err) {
        setError(err.message || "Failed to fetch cryptocurrencies");
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCryptos();
  }, [activeCategory]);

  const filteredCryptos = useMemo(() => {
    let filtered = [...cryptos];

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(term) ||
          crypto.symbol.toLowerCase().includes(term)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price":
          return b.price - a.price;
        case "change24h":
          return b.change24h - a.change24h;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [cryptos, searchTerm, sortBy]);

  const marketSummary = useMemo(() => {
    const totalValue = cryptos.reduce((sum, crypto) => sum + (Number(crypto.price) || 0), 0);
    const totalGainers = cryptos.filter((crypto) => crypto.change24h >= 0).length;
    const topMover = cryptos.reduce((best, crypto) => {
      if (!best || Number(crypto.change24h) > Number(best.change24h)) {
        return crypto;
      }
      return best;
    }, null);

    return {
      totalCount: cryptos.length,
      totalValue,
      totalGainers,
      topMover: topMover ? `${topMover.name} ${topMover.change24h >= 0 ? `+${topMover.change24h.toFixed(2)}%` : `${topMover.change24h.toFixed(2)}%`}` : "—"
    };
  }, [cryptos]);

  const CryptoRow = ({ crypto, index }) => (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 text-sm font-medium text-gray-900">
        {index + 1}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          {crypto.image ? (
            <img
              src={crypto.image}
              alt={crypto.name}
              className="w-8 h-8 rounded-full"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-300"></div>
          )}
          <div>
            <div className="font-semibold text-gray-900">{crypto.name}</div>
            <div className="text-xs text-gray-500">{crypto.symbol}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-right font-mono">
        {formatPrice(crypto.price)}
      </td>
      <td className={`px-6 py-4 text-right font-semibold ${crypto.change24h >= 0 ? "text-green-600" : "text-red-600"}`}>
        {crypto.change24h >= 0 ? "+" : ""}{crypto.change24h.toFixed(2)}%
      </td>
      <td className="px-6 py-4 text-right">
        <Link
          to={`/assets/${crypto.symbol}`}
          className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors font-semibold"
        >
          View
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-black">Explore Cryptocurrencies</h1>
          <p className="text-gray-600">Discover and track digital assets</p>
        </div>

        {/* Market summary */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Tracked assets</p>
            <p className="mt-3 text-3xl font-semibold text-gray-900">{marketSummary.totalCount}</p>
            <p className="mt-2 text-sm text-gray-500">Live prices and market data for each asset.</p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Total portfolio value</p>
            <p className="mt-3 text-3xl font-semibold text-gray-900">{formatPrice(marketSummary.totalValue)}</p>
            <p className="mt-2 text-sm text-gray-500">Based on the currently loaded assets.</p>
          </div>
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">Top mover</p>
            <p className="mt-3 text-3xl font-semibold text-gray-900">{marketSummary.topMover}</p>
            <p className="mt-2 text-sm text-gray-500">24h highest change.</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search by name or symbol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          />

          {/* Category and Sort */}
          <div className="flex flex-col md:flex-row gap-4">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            >
              <option value="price">Sort by Price</option>
              <option value="change24h">Sort by 24h Change</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading cryptocurrencies...</p>
            </div>
          </div>
        )}

        {/* Table */}
        {!isLoading && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b-2 border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">#</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">24h Change</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCryptos.map((crypto, index) => (
                  <CryptoRow key={crypto._id || index} crypto={crypto} index={index} />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* No Results */}
        {!isLoading && filteredCryptos.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-gray-600">
              No cryptocurrencies found matching your search.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Explore;

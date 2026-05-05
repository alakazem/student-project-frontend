import { Link } from "react-router-dom";

function BuySell() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Buy and Sell Cryptocurrency
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            The easiest way to buy and sell cryptocurrency. Trusted by millions of users worldwide.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* <Link
              to="/signup"
              className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
            >
              Get Started
            </Link> */}
            <Link
              to="/explore"
              className="rounded-full border border-gray-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-gray-800"
            >
              View Prices
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Why Buy & Sell with Coinbase?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Low Fees</h3>
              <p className="text-gray-600">Industry-leading low fees starting from 0.5%</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Secure</h3>
              <p className="text-gray-600">Industry-leading security to protect your assets</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Fast</h3>
              <p className="text-gray-600">Instant buying with debit card or bank account</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Cryptocurrencies */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-center">Popular Cryptocurrencies</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["Bitcoin", "Ethereum", "Solana", "Cardano", "Polygon"].map((crypto) => (
              <div key={crypto} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
                <span className="font-semibold">{crypto}</span>
                <Link to="/explore" className="text-sm text-[#1652f0] hover:underline">Trade →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold">Ready to start trading?</h2>
          <Link
            to="/signup"
            className="inline-block rounded-full bg-[#1652f0] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0c46df]"
          >
            Create Free Account
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Coinbase</span>
            </div>
            <div className="text-sm text-gray-500">
              © 2024 Coinbase Clone. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default BuySell;

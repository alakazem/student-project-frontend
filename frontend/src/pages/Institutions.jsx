import { Link } from "react-router-dom";

function Institutions() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Institutional-grade crypto solutions
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Trusted by hedge funds, asset managers, and financial institutions worldwide.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
            >
              Contact Sales
            </Link>
            <Link
              to="/company"
              className="rounded-full border border-gray-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-gray-800"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Institutional Solutions</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Prime */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Prime</h3>
              <p className="text-gray-600">Trading and custody solutions for institutional investors. Advanced trading tools, deep liquidity, and dedicated support.</p>
            </div>

            {/* Custody */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Custody</h3>
              <p className="text-gray-600">Enterprise-grade storage for digital assets. SOC 2 Type II certified, with multi-layer security and insurance coverage.</p>
            </div>

            {/* Asset Hub */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Asset Hub</h3>
              <p className="text-gray-600">List your token on Coinbase. Comprehensive listing process, market making, and liquidity support.</p>
            </div>

            {/* Grants */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Grants</h3>
              <p className="text-gray-600">Fund crypto research and development. Support innovative projects building the future of Web3.</p>
            </div>

            {/* Market Making */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100">
                <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Market Making</h3>
              <p className="text-gray-600">Provide liquidity to digital asset markets. Competitive fees and dedicated support for market makers.</p>
            </div>

            {/* Data & Analytics */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                <svg className="h-6 w-6 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Data & Analytics</h3>
              <p className="text-gray-600">Access institutional-grade market data and analytics. Real-time pricing, volume, and on-chain metrics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold">Partner with Coinbase</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-600">
            Join the world's leading institutions trust Coinbase for their digital asset needs.
          </p>
          <Link
            to="/signup"
            className="inline-block rounded-full bg-[#1652f0] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0c46df]"
          >
            Contact Sales
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold">Coinbase</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-600">
              <Link to="/company" className="hover:text-black">About</Link>
              <Link to="/company" className="hover:text-black">Careers</Link>
              <Link to="/company" className="hover:text-black">Blog</Link>
              <Link to="/company" className="hover:text-black">Security</Link>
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

export default Institutions;

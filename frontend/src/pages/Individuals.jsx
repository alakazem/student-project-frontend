import { Link } from "react-router-dom";

function Individuals() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Crypto for everyone
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Buy, sell, and store cryptocurrency. Coinbase is the easiest place to buy and sell crypto.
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
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Everything you need</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Buy & Sell */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Buy & Sell</h3>
              <p className="text-gray-600">Buy Bitcoin, Ethereum, and other popular cryptocurrencies with your bank account or debit card.</p>
            </div>

            {/* Earn Staking */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Earn Staking</h3>
              <p className="text-gray-600">Earn rewards by staking your crypto. Simply hold your assets in your Coinbase wallet and earn up to 5% APY.</p>
            </div>

            {/* Coinbase Card */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Coinbase Card</h3>
              <p className="text-gray-600">Spend your crypto instantly. Get up to 4% back in rewards on every purchase.</p>
            </div>

            {/* Wallet */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Wallet</h3>
              <p className="text-gray-600">Self-custody wallet that gives you full control of your crypto. Available on mobile and browser.</p>
            </div>

            {/* NFTs */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                <svg className="h-6 w-6 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">NFTs</h3>
              <p className="text-gray-600">Buy and sell NFTs. Discover, collect, and create digital art on the world's first NFT marketplace.</p>
            </div>

            {/* Learn */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100">
                <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Learn</h3>
              <p className="text-gray-600">Earn free crypto while learning. Watch educational videos and complete quizzes to earn rewards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold">Ready to get started?</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-600">
            Join millions of people who have chosen Coinbase as their trusted cryptocurrency platform.
          </p>
          <Link
            to="/signup"
            className="inline-block rounded-full bg-[#1652f0] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0c46df]"
          >
            Create Free Account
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

export default Individuals;

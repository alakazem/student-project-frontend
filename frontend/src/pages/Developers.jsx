import { Link } from "react-router-dom";

function Developers() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Build the future of crypto
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Powerful APIs, SDKs, and tools to build on Coinbase. Join thousands of developers building Web3.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
            >
              Start Building
            </Link>
            <Link
              to="/company"
              className="rounded-full border border-gray-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-gray-800"
            >
              View Documentation
            </Link>
          </div>
        </div>
      </section>

      {/* Developer Tools Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Developer Tools</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* API */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">APIs</h3>
              <p className="text-gray-600">REST and WebSocket APIs for trading, market data, and account management. Easy to integrate, highly available.</p>
            </div>

            {/* SDKs */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">SDKs</h3>
              <p className="text-gray-600">Official SDKs for JavaScript, Python, Go, and more. Build faster with our client libraries.</p>
            </div>

            {/* Coinbase Wallet */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Coinbase Wallet</h3>
              <p className="text-gray-600">Integrate Coinbase Wallet into your app. Give users a seamless Web3 experience with Wallet SDK.</p>
            </div>

            {/* Node */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Node</h3>
              <p className="text-gray-600">Connect to blockchain networks with our reliable node infrastructure. Ethereum, Bitcoin, and more.</p>
            </div>

            {/* Documentation */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100">
                <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Documentation</h3>
              <p className="text-gray-600">Comprehensive API and SDK documentation. Tutorials, guides, and code examples to get you started.</p>
            </div>

            {/* Sandbox */}
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                <svg className="h-6 w-6 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Sandbox</h3>
              <p className="text-gray-600">Test your integration in our sandbox environment. No real funds required, full API coverage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold">Start building in minutes</h2>
              <p className="mb-6 text-lg text-gray-600">
                Our APIs are designed to be simple and powerful. Get started with just a few lines of code.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">REST and WebSocket APIs</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Official SDKs for all major languages</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">Sandbox environment for testing</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-600">24/7 developer support</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl bg-[#1a1a1a] p-6">
              <pre className="text-sm text-gray-300 overflow-x-auto">
                <code>{`// Get account balance
const Coinbase = require('coinbase');
const client = new Coinbase({
  apiKey: 'YOUR_API_KEY',
  apiSecret: 'YOUR_API_SECRET'
});

client.getAccounts({}, (err, accounts) => {
  console.log(accounts);
});`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold">Ready to build?</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-600">
            Join thousands of developers building the future of finance on Coinbase.
          </p>
          <Link
            to="/signup"
            className="inline-block rounded-full bg-[#1652f0] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0c46df]"
          >
            Get API Keys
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

export default Developers;

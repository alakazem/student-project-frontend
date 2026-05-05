import { Link } from "react-router-dom";

function Card() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Coinbase Card
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Spend your crypto instantly. Get up to 4% back in rewards on every purchase.
          </p>
          <Link
            to="/signup"
            className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
          >
            Get Your Card
          </Link>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Earn Rewards on Every Purchase</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <span className="text-2xl font-bold text-blue-600">4%</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Bitcoin Rewards</h3>
              <p className="text-gray-600">Earn 4% back in Bitcoin on every purchase</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <span className="text-2xl font-bold text-green-600">3%</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Ethereum Rewards</h3>
              <p className="text-gray-600">Earn 3% back in Ethereum on every purchase</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <span className="text-2xl font-bold text-purple-600">1%</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">USDC Rewards</h3>
              <p className="text-gray-600">Earn 1% back in USDC on every purchase</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-center">Features</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6">
              <div className="shrink-0">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">No Annual Fees</h3>
                <p className="text-gray-600">No hidden fees. No annual fees. No surprises.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6">
              <div className="shrink-0">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">Instant Spending</h3>
                <p className="text-gray-600">Spend your crypto instantly anywhere Visa is accepted.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6">
              <div className="shrink-0">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">No Foreign Fees</h3>
                <p className="text-gray-600">Use your card abroad with no foreign transaction fees.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-6">
              <div className="shrink-0">
                <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">Cash Back</h3>
                <p className="text-gray-600">Get cash back in your favorite crypto every month.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <span className="text-lg font-bold">Coinbase</span>
            <div className="text-sm text-gray-500">© 2024 Coinbase Clone. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Card;

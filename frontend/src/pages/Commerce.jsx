import { Link } from "react-router-dom";

function Commerce() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Coinbase Commerce
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Accept cryptocurrency payments from anywhere in the world. Zero chargebacks, instant settlement.
          </p>
          {/* <Link
            to="/signup"
            className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
          >
            Get Started
          </Link> */}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Why Accept Crypto?</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <span className="text-2xl font-bold text-blue-600">0%</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Zero Chargebacks</h3>
              <p className="text-gray-600">Crypto payments are final. No fraud, no chargebacks.</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <span className="text-2xl font-bold text-green-600">$</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Low Fees</h3>
              <p className="text-gray-600">Process payments for as low as 1% fee.</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <span className="text-2xl font-bold text-purple-600">⚡</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Instant Settlement</h3>
              <p className="text-gray-600">Get paid instantly in your preferred crypto.</p>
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

export default Commerce;

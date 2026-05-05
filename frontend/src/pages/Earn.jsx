import { Link } from "react-router-dom";

function Earn() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Earn Rewards on Your Crypto
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            Earn up to 5% APY on your cryptocurrency holdings. Stake your assets and watch them grow.
          </p>
          <Link
            to="/signup"
            className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
          >
            Start Earning
          </Link>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">How It Works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Hold Crypto</h3>
              <p className="text-gray-600">Transfer your crypto to your Coinbase wallet</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Stake</h3>
              <p className="text-gray-600">Enable staking on supported assets</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Earn</h3>
              <p className="text-gray-600">Receive rewards directly in your wallet</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-center">Supported Assets</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-4 text-left font-semibold">Asset</th>
                  <th className="pb-4 text-left font-semibold">APY</th>
                  <th className="pb-4 text-left font-semibold">Minimum</th>
                  <th className="pb-4 text-left font-semibold">Lock-up</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Ethereum", apy: "4.5%", min: "0.01 ETH", lockup: "None" },
                  { name: "Cardano", apy: "4.0%", min: "10 ADA", lockup: "None" },
                  { name: "Solana", apy: "5.0%", min: "0.01 SOL", lockup: "None" },
                  { name: "Polygon", apy: "5.0%", min: "10 MATIC", lockup: "None" },
                ].map((asset) => (
                  <tr key={asset.name} className="border-b border-gray-100">
                    <td className="py-4 font-semibold">{asset.name}</td>
                    <td className="py-4 text-green-600">{asset.apy}</td>
                    <td className="py-4 text-gray-600">{asset.min}</td>
                    <td className="py-4 text-gray-600">{asset.lockup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default Earn;

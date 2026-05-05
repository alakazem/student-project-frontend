import { Link } from "react-router-dom";

function WalletSDK() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Coinbase Wallet SDK</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">Integrate Coinbase Wallet into your dApp. Enable users to connect with one click.</p>
          <Link to="/developers" className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]">Get Started</Link>
        </div>
      </section>
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="text-sm text-gray-500">© 2024 Coinbase Clone. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
export default WalletSDK;

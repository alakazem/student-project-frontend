import { Link } from "react-router-dom";

function Node() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Coinbase Node</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">Connect to blockchain data with reliable, scalable infrastructure. JSON-RPC and REST APIs.</p>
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
export default Node;

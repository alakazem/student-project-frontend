import { Link } from "react-router-dom";

function Careers() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Join Our Team</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">Help build the financial system of the future. Work on challenging problems with smart, passionate people.</p>
          <Link to="/signup" className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]">View Openings</Link>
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
export default Careers;

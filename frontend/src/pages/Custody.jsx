import { Link } from "react-router-dom";

function Custody() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Coinbase Custody</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">Secure storage for institutional assets. SOC 2 Type II certified, with multi-layer security.</p>
          <Link to="/signup" className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]">Contact Sales</Link>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Security Features</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {["SOC 2 Type II", "Multi-layer Security", "Insurance Coverage"].map((feature) => (
              <div key={feature} className="rounded-2xl border border-gray-200 p-6 text-center">
                <h3 className="text-xl font-semibold">{feature}</h3>
                <p className="mt-2 text-gray-600">Enterprise-grade security for your assets.</p>
              </div>
            ))}
          </div>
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
export default Custody;

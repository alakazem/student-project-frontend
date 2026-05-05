import { Link } from "react-router-dom";

function Security() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Security</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">How we keep your crypto and data safe. Your security is our top priority.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Security Measures</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {["Two-Factor Authentication", "Cold Storage", "Insurance Coverage"].map((feature) => (
              <div key={feature} className="rounded-2xl border border-gray-200 p-6 text-center">
                <h3 className="text-xl font-semibold">{feature}</h3>
                <p className="mt-2 text-gray-600">Industry-leading security for your assets.</p>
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
export default Security;

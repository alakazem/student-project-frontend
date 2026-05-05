import { Link } from "react-router-dom";

function Blog() {
  return (
    <div className="min-h-screen bg-white text-black">
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">Coinbase Blog</h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">Insights, updates, and stories from the world of cryptocurrency.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold">Latest Articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {["Understanding Bitcoin", "Getting Started with Crypto", "Security Best Practices"].map((article) => (
              <div key={article} className="rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold">{article}</h3>
                <p className="mt-2 text-sm text-gray-600">Read more →</p>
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
export default Blog;

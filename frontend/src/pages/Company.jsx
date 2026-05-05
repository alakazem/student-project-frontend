import { Link } from "react-router-dom";

function Company() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Hero Section */}
      <section className="bg-[#0A0A0A] py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Building the crypto economy
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400">
            We're on a mission to create a more open, fair, and accessible financial system for everyone.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/signup"
              className="rounded-full bg-[#3b82f6] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#2563eb]"
            >
              Join Our Team
            </Link>
            <Link
              to="/learn"
              className="rounded-full border border-gray-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-gray-800"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold">About Coinbase</h2>
              <p className="mb-6 text-lg text-gray-600">
                Founded in 2012, Coinbase is the easiest place to buy, sell, and store cryptocurrency. We believe in an open financial system that creates more economic freedom for everyone.
              </p>
              <p className="text-lg text-gray-600">
                Our mission is to increase economic freedom in the world. We're building the trusted cryptocurrency platform for the next billion users.
              </p>
            </div>
            <div className="rounded-2xl bg-gray-100 p-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1652f0]">100M+</div>
                  <div className="mt-2 text-gray-600">Users</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1652f0]">$150B+</div>
                  <div className="mt-2 text-gray-600">Trading Volume</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1652f0]">100+</div>
                  <div className="mt-2 text-gray-600">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#1652f0]">$500M+</div>
                  <div className="mt-2 text-gray-600">Assets Secured</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Mission Driven */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Mission Driven</h3>
              <p className="text-gray-600">We're on a mission to create a more open, fair, and accessible financial system for everyone.</p>
            </div>

            {/* User Focused */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">User Focused</h3>
              <p className="text-gray-600">We put our users first. Every decision we make is guided by what's best for our customers.</p>
            </div>

            {/* Transparent */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Transparent</h3>
              <p className="text-gray-600">We believe in transparency and trust. We're open about how we operate and make decisions.</p>
            </div>

            {/* Innovative */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100">
                <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Innovative</h3>
              <p className="text-gray-600">We push the boundaries of what's possible. We're constantly innovating to build better products.</p>
            </div>

            {/* Secure */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100">
                <svg className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Secure</h3>
              <p className="text-gray-600">Security is our top priority. We use industry-leading security practices to protect your assets.</p>
            </div>

            {/* Global */}
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                <svg className="h-6 w-6 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Global</h3>
              <p className="text-gray-600">We're building for everyone, everywhere. We operate in over 100 countries around the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-bold text-center">Latest from Our Blog</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 h-48 rounded-xl bg-gray-100"></div>
              <h3 className="mb-2 text-xl font-semibold">Building the Future of Finance</h3>
              <p className="mb-4 text-gray-600">How we're working to create a more open financial system.</p>
              <Link to="/learn" className="text-[#1652f0] hover:underline">Read more →</Link>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 h-48 rounded-xl bg-gray-100"></div>
              <h3 className="mb-2 text-xl font-semibold">Security First Approach</h3>
              <p className="mb-4 text-gray-600">Our commitment to keeping your assets safe.</p>
              <Link to="/learn" className="text-[#1652f0] hover:underline">Read more →</Link>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6">
              <div className="mb-4 h-48 rounded-xl bg-gray-100"></div>
              <h3 className="mb-2 text-xl font-semibold">Expanding Global Access</h3>
              <p className="mb-4 text-gray-600">Bringing cryptocurrency to the next billion users.</p>
              <Link to="/learn" className="text-[#1652f0] hover:underline">Read more →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-[1220px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold">Join Our Mission</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg text-gray-600">
            Help us build the future of finance. We're always looking for talented people to join our team.
          </p>
          <Link
            to="/signup"
            className="inline-block rounded-full bg-[#1652f0] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#0c46df]"
          >
            View Open Positions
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

export default Company;

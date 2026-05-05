import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SignupSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is verified
    const isVerified = localStorage.getItem("emailVerified");
    if (!isVerified) {
      navigate("/signup-details");
    }
  }, [navigate]);

  const handleStartTrading = () => {
    // Clear verification data but keep user logged in
    localStorage.removeItem("emailVerified");
    localStorage.removeItem("verificationEmail");
    localStorage.removeItem("accountType");

    // Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#141414] px-4 py-10">
      <div aria-label="Coinbase home" className="absolute left-6 top-6 text-white sm:left-8 sm:top-8">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" className="h-10 w-10" fill="currentColor">
          <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" />
        </svg>
      </div>

      <div className="w-full max-w-md space-y-8 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
          <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to Coinbase!</h1>
          <p className="text-gray-400 text-lg mb-6">
            Your account has been successfully created and verified. You're now ready to start your crypto journey.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-gray-600">
            <h3 className="text-white font-semibold mb-2">What's next?</h3>
            <ul className="text-gray-400 text-sm space-y-1 text-left">
              <li>• Complete your profile setup</li>
              <li>• Add payment methods</li>
              <li>• Buy your first cryptocurrency</li>
              <li>• Explore trading opportunities</li>
            </ul>
          </div>

          <button
            onClick={handleStartTrading}
            className="w-full rounded-full bg-blue-600 py-4 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Start Trading
          </button>
        </div>

        <div className="pt-4">
          <p className="text-gray-400 text-sm">
            Need help getting started?{" "}
            <a href="/learn" className="text-blue-400 hover:text-blue-300">
              Visit our Learn section
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default SignupSuccess;
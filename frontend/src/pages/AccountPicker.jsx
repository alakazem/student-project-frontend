import { useState } from "react";
import { useNavigate } from "react-router-dom";

const accountTypes = [
  {
    id: "personal",
    title: "Personal",
    description: "For individuals who want to buy, sell, and manage cryptocurrencies",
    features: ["Buy & sell crypto", "Secure wallet", "Earn rewards", "NFT marketplace"],
  },
  {
    id: "business",
    title: "Business",
    description: "For businesses that want to accept crypto payments and manage digital assets",
    features: ["Accept crypto payments", "Business wallet", "Commerce tools", "Institutional custody"],
  },
  {
    id: "institution",
    title: "Institution",
    description: "For institutions requiring advanced trading, custody, and compliance solutions",
    features: ["Prime trading", "Institutional custody", "Asset listing", "Compliance tools"],
  },
];

function AccountPicker() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");

  const handleContinue = () => {
    if (selectedType) {
      // Store the selected type in localStorage or context if needed
      localStorage.setItem("accountType", selectedType);
      navigate("/signup-details");
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#141414] px-4 py-10">
      <div aria-label="Coinbase home" className="absolute left-6 top-6 text-white sm:left-8 sm:top-8">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" className="h-10 w-10" fill="currentColor">
          <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" />
        </svg>
      </div>

      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Choose your account type</h1>
          <p className="text-gray-400 text-lg">Select the option that best describes how you'll use Coinbase</p>
        </div>

        <div className="grid gap-4 md:grid-cols-1">
          {accountTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`cursor-pointer rounded-xl border-2 p-6 transition-all ${
                selectedType === type.id
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-gray-600 bg-[#1a1a1a] hover:border-gray-500"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`mt-1 h-4 w-4 rounded-full border-2 ${
                  selectedType === type.id ? "border-blue-500 bg-blue-500" : "border-gray-400"
                }`}>
                  {selectedType === type.id && (
                    <div className="h-full w-full rounded-full bg-white scale-50"></div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{type.title}</h3>
                  <p className="text-gray-400 mb-4">{type.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {type.features.map((feature, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-gray-700 px-3 py-1 text-sm text-gray-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center pt-6">
          <button
            onClick={handleContinue}
            disabled={!selectedType}
            className={`rounded-full px-8 py-3 text-lg font-semibold transition-colors ${
              selectedType
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-gray-600 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>

        <div className="text-center">
          <p className="text-gray-400">
            Already have an account?{" "}
            <a href="/signin" className="text-blue-400 hover:text-blue-300">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default AccountPicker;

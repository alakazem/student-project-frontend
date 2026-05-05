import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

function EmailVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyEmail } = useAuth();
  const [verificationCode, setVerificationCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [devVerificationCode, setDevVerificationCode] = useState("");

  const queryParams = new URLSearchParams(location.search);
  const queryEmail = queryParams.get('email');
  const queryCode = queryParams.get('code');
  const email = queryEmail || location.state?.email || localStorage.getItem("verificationEmail");

  useEffect(() => {
    if (!email) {
      navigate("/signup-details");
    }
  }, [email, navigate]);

  useEffect(() => {
    if (queryCode && queryCode.length === 6) {
      setVerificationCode(queryCode);
    } else {
      const code = localStorage.getItem("devVerificationCode");
      if (code) {
        setVerificationCode(code);
        setDevVerificationCode(code);
      }
    }
  }, [queryCode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (verificationCode.length !== 6) {
      setError("Please enter a valid 6-digit verification code");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const pendingSignup = localStorage.getItem("pendingSignup");
      const signupData = pendingSignup ? JSON.parse(pendingSignup) : null;
      const verificationEmail = signupData?.email || email;

      if (!verificationEmail) {
        throw new Error("Signup data not found. Please try signing up again.");
      }

      await verifyEmail(verificationEmail, verificationCode);
      localStorage.removeItem("pendingSignup");
      localStorage.removeItem("verificationEmail");
      localStorage.removeItem("devVerificationCode");
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!email) {
      setResendMessage("Cannot resend without a valid email. Please restart signup.");
      return;
    }

    setResendLoading(true);
    setResendMessage("");

    try {
      const response = await api.resendVerificationCode(email);
      setResendMessage(response.message || "Verification code sent successfully!");
    } catch (err) {
      setResendMessage(err.message || "Failed to resend code. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  const handleCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // Only allow digits
    if (value.length <= 6) {
      setVerificationCode(value);
      setError("");
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-[#141414] px-4 py-10">
      <div aria-label="Coinbase home" className="absolute left-6 top-6 text-white sm:left-8 sm:top-8">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" className="h-10 w-10" fill="currentColor">
          <path d="M20.032 28.5c-4.705 0-8.516-3.804-8.516-8.5s3.81-8.5 8.516-8.5a8.51 8.51 0 0 1 8.388 7.083H37C36.276 9.857 28.96 3 20.032 3 10.629 3 3 10.615 3 20s7.629 17 17.032 17C28.959 37 36.276 30.143 37 21.417h-8.58a8.51 8.51 0 0 1-8.388 7.083" />
        </svg>
      </div>

      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/10">
            <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Check your email</h1>
          <p className="text-gray-400">
            We've sent a verification code to{" "}
            <span className="text-white font-medium">{email}</span>
          </p>
          {devVerificationCode && (
            <div className="rounded-lg bg-yellow-500/10 border border-yellow-500 p-3 mt-4">
              <p className="text-yellow-100 text-sm">Development mode email delivery is disabled.</p>
              <p className="text-yellow-100 text-sm">Use this code to verify: <strong>{devVerificationCode}</strong></p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Verification Code
            </label>
            <input
              type="text"
              value={verificationCode}
              onChange={handleCodeChange}
              placeholder="Enter 6-digit code"
              className="w-full rounded-lg border border-gray-600 bg-[#1a1a1a] px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-blue-500 text-center text-2xl font-mono tracking-widest"
              maxLength={6}
            />
            {error && (
              <p className="text-red-500 text-sm mt-1">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || verificationCode.length !== 6}
            className={`w-full rounded-full py-3 text-lg font-semibold transition-colors ${
              isLoading || verificationCode.length !== 6
                ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isLoading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="text-center space-y-2">
          <p className="text-gray-400 text-sm">
            Didn't receive the code?{" "}
            <button
              type="button"
              onClick={handleResendCode}
              disabled={resendLoading}
              className="text-blue-400 hover:text-blue-300 font-medium disabled:opacity-50"
            >
              {resendLoading ? "Sending..." : "Resend code"}
            </button>
          </p>
          {resendMessage && (
            <p className={`text-sm ${resendMessage.includes("successfully") ? "text-green-400" : "text-red-400"}`}>
              {resendMessage}
            </p>
          )}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/signup-details")}
            className="text-gray-400 hover:text-gray-300 text-sm"
          >
            ← Back to sign up
          </button>
        </div>
      </div>
    </section>
  );
}

export default EmailVerification;
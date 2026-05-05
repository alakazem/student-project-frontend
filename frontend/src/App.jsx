import { Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/layout/Navbar";
import WarningBanner from "./components/common/WarningBanner";
import FooterDisclaimer from "./components/common/FooterDisclaimer";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import Advanced from "./pages/Advanced";
import AssetDetail from "./pages/AssetDetail";
import Explore from "./pages/Explore";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import SignIn from "./pages/SignIn";
import SignUpDetails from "./pages/SignUpDetails";
import AccountPicker from "./pages/AccountPicker";
import EmailVerification from "./pages/EmailVerification";
import SignupSuccess from "./pages/SignupSuccess";
import Profile from "./pages/Profile";
import Individuals from "./pages/Individuals";
import Businesses from "./pages/Businesses";
import Institutions from "./pages/Institutions";
import Developers from "./pages/Developers";
import Company from "./pages/Company";
import BuySell from "./pages/BuySell";
import Earn from "./pages/Earn";
import Card from "./pages/Card";
import Wallet from "./pages/Wallet";
import NFTs from "./pages/NFTs";
import Commerce from "./pages/Commerce";
import Prime from "./pages/Prime";
import Custody from "./pages/Custody";
import Exchange from "./pages/Exchange";
import AssetHub from "./pages/AssetHub";
import Grants from "./pages/Grants";
import DevDocs from "./pages/DevDocs";
import WalletSDK from "./pages/WalletSDK";
import Node from "./pages/Node";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import Blog from "./pages/Blog";
import Security from "./pages/Security";
import Dashboard from "./pages/Dashboard";

function App() {
  const { pathname } = useLocation();
  const authRoutes = ["/signin", "/signup", "/signup-details", "/email-verification", "/signup-success"];
  const isAuthPage = authRoutes.includes(pathname);
  const showWarningBanner = pathname.startsWith("/signup") || pathname === "/signin" || pathname === "/email-verification";
  const isAdvancedPage = pathname === "/advanced";

  return (
    <AuthProvider>
      <div className={`min-h-screen ${isAdvancedPage ? "bg-[#0A0A0A] text-white" : "bg-white text-black"}`}>
        {!isAuthPage && <Navbar isDark={isAdvancedPage} />}
        {showWarningBanner && <WarningBanner />}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/assets/:symbol" element={<AssetDetail />} />
            <Route path="/advanced" element={<Advanced />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<AccountPicker />} />
            <Route path="/signup-details" element={<SignUpDetails />} />
            <Route path="/email-verification" element={<EmailVerification />} />
            <Route path="/signup-success" element={<SignupSuccess />} />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            <Route path="/individuals" element={<Individuals />} />
            <Route path="/businesses" element={<Businesses />} />
            <Route path="/institutions" element={<Institutions />} />
            <Route path="/developers" element={<Developers />} />
            <Route path="/company" element={<Company />} />
            {/* Individuals dropdown routes */}
            <Route path="/buy-sell" element={<BuySell />} />
            <Route path="/earn" element={<Earn />} />
            <Route path="/card" element={<Card />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/nfts" element={<NFTs />} />
            {/* Businesses dropdown routes */}
            <Route path="/commerce" element={<Commerce />} />
            <Route path="/prime" element={<Prime />} />
            <Route path="/custody" element={<Custody />} />
            <Route path="/exchange" element={<Exchange />} />
            {/* Institutions dropdown routes */}
            <Route path="/institutions-prime" element={<Prime />} />
            <Route path="/institutions-custody" element={<Custody />} />
            <Route path="/asset-hub" element={<AssetHub />} />
            <Route path="/grants" element={<Grants />} />
            {/* Developers dropdown routes */}
            <Route path="/dev-docs" element={<DevDocs />} />
            <Route path="/wallet-sdk" element={<WalletSDK />} />
            <Route path="/node" element={<Node />} />
            {/* Company dropdown routes */}
            <Route path="/careers" element={<Careers />} />
            <Route path="/press" element={<Press />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/security" element={<Security />} />
            {/* Dashboard */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <FooterDisclaimer />
      </div>
    </AuthProvider>
  );
}

export default App;

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/signin");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-white text-black py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Profile</h1>
          <p className="text-gray-600">Manage your account information</p>
        </div>

        {/* Profile Card */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 mb-8">
          <div className="mb-6">
            <p className="text-gray-600 text-sm mb-1">Full Name</p>
            <p className="text-2xl font-semibold text-black">{user?.name}</p>
          </div>

          <div className="mb-6">
            <p className="text-gray-600 text-sm mb-1">Email Address</p>
            <p className="text-lg text-black">{user?.email}</p>
          </div>

          {user?.createdAt && (
            <div className="mb-6">
              <p className="text-gray-600 text-sm mb-1">Account Created</p>
              <p className="text-lg text-black">{formatDate(user.createdAt)}</p>
            </div>
          )}

          <div className="flex gap-4 pt-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
            >
              Logout
            </button>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Back to Home
            </button>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8">
          <h2 className="text-2xl font-semibold mb-6">Account Details</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-600">Account Status</span>
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                Active
              </span>
            </div>
            
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-600">Email Verified</span>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                Yes
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Two-Factor Authentication</span>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-sm font-semibold">
                Enable
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const normalizeUser = (user) => {
    if (!user) return null;
    const names = user.name?.trim().split(/\s+/) || [];
    return {
      ...user,
      firstName: user.firstName || names[0] || "",
      lastName: user.lastName || names.slice(1).join(" ") || ""
    };
  };

  const checkAuth = async () => {
    try {
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        const response = await api.getProfile(storedToken);
        setUser(normalizeUser(response.user));
        setToken(storedToken);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await api.login(email, password);
      localStorage.setItem("token", response.token);
      setToken(response.token);
      setUser(normalizeUser(response.user));
      return response;
    } catch (error) {
      throw error;
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.register(name, email, password);
      if (response.token) {
        localStorage.setItem("token", response.token);
        setToken(response.token);
        setUser(normalizeUser(response.user));
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  const verifyEmail = async (email, code) => {
    try {
      const response = await api.verifyEmail(email, code);
      if (response.token) {
        localStorage.setItem("token", response.token);
        setToken(response.token);
        setUser(normalizeUser(response.user));
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await api.logout(token);
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    }
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    verifyEmail,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

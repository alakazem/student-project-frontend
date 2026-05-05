const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''; // Use relative /api path during development

const parseJsonResponse = async (response) => {
  const text = await response.text();
  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`Failed to parse server response: ${error.message}`);
  }
};

export const api = {
  // Authentication endpoints
  register: async (name, email, password) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ name, email, password }),
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }
    return data;
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }
    return data;
  },

  verifyEmail: async (email, code) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ email, code }),
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Verification failed');
    }
    return data;
  },

  resendVerificationCode: async (email) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/resend-verification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ email }),
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Could not resend verification code');
    }
    return data;
  },

  getProfile: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch profile');
    }
    return data;
  },

  logout: async (token) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
    });
    return await parseJsonResponse(response);
  },

  // Cryptocurrency endpoints
  getAllCryptos: async () => {
    const response = await fetch(`${API_BASE_URL}/api/crypto`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch cryptocurrencies');
    }
    return data;
  },

  getTopGainers: async (limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/api/crypto/gainers?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch top gainers');
    }
    return data;
  },

  getNewListings: async (limit = 10) => {
    const response = await fetch(`${API_BASE_URL}/api/crypto/new?limit=${limit}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch new listings');
    }
    return data;
  },

  createCrypto: async (token, { name, symbol, price, image, change24h }) => {
    const response = await fetch(`${API_BASE_URL}/api/crypto`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
      body: JSON.stringify({ name, symbol, price, image, change24h }),
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create cryptocurrency');
    }
    return data;
  },

  getCryptoById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/crypto/${id}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch cryptocurrency');
    }
    return data;
  },

  updateCrypto: async (token, id, updates) => {
    const response = await fetch(`${API_BASE_URL}/api/crypto/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
      body: JSON.stringify(updates),
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to update cryptocurrency');
    }
    return data;
  },

  deleteCrypto: async (token, id) => {
    const response = await fetch(`${API_BASE_URL}/api/crypto/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
    });
    const data = await parseJsonResponse(response);
    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete cryptocurrency');
    }
    return data;
  },
};

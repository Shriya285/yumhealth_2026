import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

// The demo has no server, so auth is off unless REACT_APP_AUTH_ENABLED=true is set at build time.
const AUTH_ENABLED = process.env.REACT_APP_AUTH_ENABLED === 'true';
const NO_SERVER = "Sign-in is turned off in this demo. You can browse everything without an account.";

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const checkLoggedIn = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (AUTH_ENABLED && token) {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const res = await axios.get('/api/auth/user');
          setCurrentUser(res.data);
        }
      } catch (err) {
        localStorage.removeItem('authToken');
        delete axios.defaults.headers.common['Authorization'];
      } finally {
        setLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  const login = async (email, password) => {
    if (!AUTH_ENABLED) {
      setError(NO_SERVER);
      return false;
    }
    try {
      setError(null);
      const res = await axios.post('/api/auth/login', { email, password });
      // Static hosts can answer with a web page instead of an error, so check for a token
      if (!res.data?.token) throw new Error('No auth server');
      localStorage.setItem('authToken', res.data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      setCurrentUser(res.data.user);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || NO_SERVER);
      return false;
    }
  };

  const signup = async (name, email, password) => {
    if (!AUTH_ENABLED) {
      setError(NO_SERVER);
      return false;
    }
    try {
      setError(null);
      const res = await axios.post('/api/auth/signup', { name, email, password });
      // Static hosts can answer with a web page instead of an error, so check for a token
      if (!res.data?.token) throw new Error('No auth server');
      localStorage.setItem('authToken', res.data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      setCurrentUser(res.data.user);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || NO_SERVER);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    delete axios.defaults.headers.common['Authorization'];
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        error,
        login,
        signup,
        logout,
        clearError: () => setError(null)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

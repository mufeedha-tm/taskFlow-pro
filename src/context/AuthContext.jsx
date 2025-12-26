import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("auth_user"));
    if (storedUser) setUser(storedUser);
  }, []);

  const register = (data) => {
    localStorage.setItem("registered_user", JSON.stringify(data));
  };

  const login = (email, password) => {
    const stored = JSON.parse(localStorage.getItem("registered_user"));
    if (!stored) return false;

    if (stored.email === email && stored.password === password) {
      localStorage.setItem("auth_user", JSON.stringify(stored));
      setUser(stored);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("auth_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

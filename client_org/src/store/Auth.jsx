import React, { createContext, useContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
/* eslint-disable react-refresh/only-export-components */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const [user, setUser] = useState("");

  const storeTokenInLS = (serverToken) => {
    localStorage.setItem("token", serverToken);
    setToken(serverToken);
  };

  let isloggedIn = !!token;

  // tackling the logout functionality

  const LogoutUser = () => {
    setToken("");
    return localStorage.removeItem("token");
  };

  // JWT AUTHENTICATION --> TO GET CURRENT USER DATA
  const userAuthentication = async () => {
    if (!token) return;
    try {
      const response = await fetch("http://localhost:4000/api/auth/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        console.log("Auth failed");
        return;
      }
      const data = await response.json();
      console.log("user data fro  auth.jsx", data.userData);
      setUser(data.userData);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    if (token) {
      userAuthentication();
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{ isloggedIn, storeTokenInLS, LogoutUser, user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
/* eslint-disable react-refresh/only-export-components */
export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  console.log("useAuth context value:", authContextValue);
  {
    /*
  if (!authContextValue) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  
  */
  }
  return authContextValue;
};

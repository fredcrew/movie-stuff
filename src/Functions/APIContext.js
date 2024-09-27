"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

const ApiContext = createContext();

export const useApi = () => useContext(ApiContext);

export const ApiProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");
        if (!response.ok) {
          setLoading(false);
        }
        const data = await response.json();
        setUser(data);
      } catch (error) {
        setLoading(false);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  return (
    <ApiContext.Provider value={{ user, loading, error, fetchUserData }}>
      {children}
    </ApiContext.Provider>
  );
};

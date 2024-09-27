"use client";

import React, { useEffect, useState } from "react";
import "./page.css";
import Header from "../../components/Header/Header";
import AccountPageMain from "@/components/AccountPage2/AccountPageMain";
import Footer from "../../components/Footer/Footer";
import { ApiProvider } from "../../Functions/APIContext";
import ClipLoader from "react-spinners/ClipLoader";

function AccountPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");
        if (!response.ok) {
          setLoading(false);
          setUser(null);
        }

        if (response.status === 201) {
          const data = await response.json();
          setUser(data);
          setLoading(false);
        }
      } catch (error) {
        setUser(null);
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          position: "absolute",
          top: 0,
          left: 0,
          backgroundColor: "#1C1C1C",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "darkgrey",
        }}
      >
        <ClipLoader size={50} color="#3498db" />
      </div>
    );
  }

  return (
    <div id="accountpage">
      <Header />
      <ApiProvider>
        <AccountPageMain user={user} />
      </ApiProvider>
      <Footer />
    </div>
  );
}

export default AccountPage;

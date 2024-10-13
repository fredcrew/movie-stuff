"use client";

import React, { useState, useEffect } from "react";
import ProfileSection from "./Sections/Profile/ProfileSection";
import MyRatedSection from "./Sections/RatingSection/MyRatedSection";
import MyAccountSection from "./Sections/AccountSection/AccountSection";
import SettingsSection from "./Sections/SettingsSection/SettingsSection";
import styles from "./AccountPageMain.module.css";
import TopBar from "./TopBar";
import LoginPage from "./LoginPage";
import useGetFriendData from "@/Fetches/getFriendData";

function AccountPageMain({ user }) {
  const [activeSection, setActiveSection] = useState(
    user ? "profile" : "LogOn"
  );
  const [signUpSection, setSignUpSection] = useState("LogOn");

  const [friendData, setFriendData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestedNumber, setRequestedNumber] = useState();

  const getFriendData = useGetFriendData(
    user?.userName,
    setFriendData,
    setLoading
  );

  useEffect(() => {
    if (user && user.userName) {
      getFriendData(user.userName);
    }
  }, [user, getFriendData]);

  const components = {
    profile: (
      <ProfileSection
        user={user}
        friendData={friendData?.friendData}
        loading={loading}
      />
    ),
    ratings: <MyRatedSection user={user ? user.userName : user} />,
    settings: <SettingsSection user={user ? user.userName : user} />,
    account: <MyAccountSection />,
  };

  const validSections = new Set(["ratings", "profile", "settings", "account"]);

  const isValidSection = validSections.has(activeSection);

  useEffect(() => {
    const getfriendRequestList = async () => {
      try {
        const response = await fetch("/api/getFriendRequestList");

        const data = await response.json();

        if (response.status === 200) {
          setRequestedNumber(data.friends.length);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getfriendRequestList();
  }, []);

  return (
    <>
      {isValidSection && (
        <>
          <TopBar personData={friendData?.friendData || {}} />
          <nav className={styles["sections-nav"]}>
            <button
              onClick={() => setActiveSection("profile")}
              style={{
                backgroundColor:
                  activeSection === "profile" ? "grey" : "transparent",
                color: activeSection === "profile" ? "white" : "darkgrey",
              }}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveSection("ratings")}
              style={{
                backgroundColor:
                  activeSection === "ratings" ? "grey" : "transparent",
                color: activeSection === "ratings" ? "white" : "darkgrey",
              }}
            >
              Ratings
            </button>
            <button
              onClick={() => setActiveSection("account")}
              style={{
                backgroundColor:
                  activeSection === "account" ? "grey" : "transparent",
                color: activeSection === "account" ? "white" : "darkgrey",
              }}
            >
              Account
              {requestedNumber === 0 && (
                <div className={styles["notification-circle"]}>
                  <h1 className={styles["notification-count"]}>
                    {requestedNumber}
                  </h1>
                </div>
              )}
            </button>

            <button
              onClick={() => setActiveSection("settings")}
              style={{
                backgroundColor:
                  activeSection === "settings" ? "grey" : "transparent",
                color: activeSection === "settings" ? "white" : "darkgrey",
              }}
            >
              Settings
            </button>
          </nav>
          {components[activeSection]}
        </>
      )}

      <LoginPage
        activeSection={activeSection}
        signUpSection={signUpSection}
        setSignUpSection={setSignUpSection}
      />
    </>
  );
}

export default AccountPageMain;

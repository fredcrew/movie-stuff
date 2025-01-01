"use client";

import React, { useState, useEffect } from "react";
import MyRatedSection from "./Sections/RatingSection/MyRatedSection";
import MyAccountSection from "./Sections/AccountSection/AccountSection";
import SettingsSection from "./Sections/SettingsSection/SettingsSection";
import LoginPage from "./LoginPage";
import useGetFriendData from "@/Fetches/getFriendData";
import Profile from "./Sections/Profile/Profile";
import styles from "./AccountPageMain.module.css";
import { FaArrowCircleLeft } from "react-icons/fa";
import WatchList from "./Sections/Profile/WatchList";

function AccountPageMain({ user }) {
  const [activeSection, setActiveSection] = useState(
    user ? "profile" : "LogOn"
  );
  const [signUpSection, setSignUpSection] = useState("LogOn");

  const [friendData, setFriendData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requestedNumber, setRequestedNumber] = useState();

  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 900);

  const changeSection = () => {
    setActiveSection("ratings");
  };

  const handleBackProfile = () => {
    setActiveSection("profile");
  };

  const handleSettingsClick = () => {
    setActiveSection("settings");
  };

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 900);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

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
      <>
        {user && (
          <>
            <Profile
              loading={loading}
              friendData={friendData?.friendData}
              smallScreen={isSmallScreen}
              changeSection={changeSection}
              handleSettingsClick={handleSettingsClick}
            />
            <WatchList />
          </>
        )}
      </>
    ),
    ratings: (
      <>
        <button
          className={styles["back-profile"]}
          onClick={() => setActiveSection("profile")}
        >
          <FaArrowCircleLeft
            style={{
              position: "relative",
              top: "2px",
              transform: "scale(1.2)",
            }}
          />{" "}
          Back to Profile
        </button>
        <MyRatedSection
          user={user ? user.userName : user}
          handleBackProfile={handleBackProfile}
        />
      </>
    ),
    settings: (
      <>
        <button
          className={styles["back-profile"]}
          onClick={() => setActiveSection("profile")}
        >
          <FaArrowCircleLeft
            style={{
              position: "relative",
              top: "2px",
              transform: "scale(1.2)",
            }}
          />{" "}
          Back to Profile
        </button>
        <MyAccountSection />
        <SettingsSection user={user ? user.userName : user} />{" "}
      </>
    ),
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
          {/* <nav className={styles["sections-nav"]}>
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
              {requestedNumber > 0 && (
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
          </nav> */}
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

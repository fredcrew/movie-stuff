"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import ProfileSection from "./Sections/Profile/ProfileSection";
import MyRatedSection from "./Sections/RatingSection/MyRatedSection";
import MyAccountSection from "./Sections/AccountSection/AccountSection";
import SettingsSection from "./Sections/SettingsSection/SettingsSection";
import styles from "./AccountPageMain.module.css";
import { useApi } from "@/Functions/APIContext";
import { uploadFiles } from "@/Functions/UploadFile";
import { checkLoginStatus } from "@/Fetches/MongoDBPosts";
import DefaultProfilePicture from "../../Media/Oppenheimer.jpg";
import Link from "next/link";
import TopBar from "./TopBar";
import useGetFriendData from "@/Fetches/getFriendData";
import { getFilmData } from "@/Fetches/TMDBFetches";

function AccountPageMain() {
  const [activeSection, setActiveSection] = useState("");
  const [signUpSection, setSignUpSection] = useState("LogOn");
  const [profilePicUrl, setProfilePicUrl] = useState(DefaultProfilePicture);
  const [signUpMessage, setSignUpMessage] = useState("");
  const [showingCreateProfile, setShowingCreateProfile] = useState(false);

  const [images, setImages] = useState({
    ProfilePicture: null,
  });

  const { user } = useApi();

  const [signUpFormData, setSignUpFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    UserName: "",
    Age: 0,
    Password: "",
    RepeatPassword: "",
  });

  const [logInFormData, setLogInFormData] = useState({
    UserName: "",
    Password: "",
  });

  const [friendData, setFriendData] = useState(null);
  const [recentReviews, setRecentReviews] = useState([]);
  const [fiveStarFilms, setFiveStarFilms] = useState([]);

  const getFriendData = useGetFriendData(
    user?.userName,
    setFriendData,
    setRecentReviews,
    setFiveStarFilms
  );

  useEffect(() => {
    if (user?.userName) {
      getFriendData(user.userName);
    }
  }, [user, getFriendData]);

  const components = {
    profile: <ProfileSection />,
    ratings: <MyRatedSection user={user ? user.userName : user} />,
    settings: <SettingsSection user={user ? user.userName : user} />,
    account: <MyAccountSection />,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await uploadFiles(images, signUpFormData.UserName);

    if (result.Message === "worked") {
      setSignUpMessage("Success, now please log on");
    } else {
      console.error("Failed to upload files");
    }
  };

  useEffect(() => {
    const fetchLoginStatus = async () => {
      try {
        const status = await checkLoginStatus();

        setActiveSection(status === "My Profile" ? "profile" : "LogOn");
      } catch (error) {
        console.error("Error fetching login status:", error);
        setActiveSection("LogOn");
      }
    };

    fetchLoginStatus();
  }, []);

  const handleLogInSubmit = async (event) => {
    event.preventDefault();

    if (!logInFormData.Password || !logInFormData.UserName) {
      setSignUpMessage("Please Fill out both forms");
      setTimeout(() => {
        setSignUpMessage("");
      }, 5000);
      return;
    }

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(logInFormData),
      });

      if (response.status === 200) {
        setSignUpMessage("Success");
        const responseData = await response.json();
        document.cookie = `token=${responseData.token}; Path=/; Max-Age=${
          60 * 60 * 24 * 7
        }; SameSite=Strict; Secure`;
        window.location.href = "/AccountPage";
      } else if (response.status === 401) {
        setSignUpMessage("Incorrect Details");
      }
    } catch (error) {
      console.error("Errors:", error);
    }

    setTimeout(() => {
      setSignUpMessage("");
    }, 5000);
  };

  const handleImageUpload = (type, event) => {
    const file = event.target.files[0];
    setImages((prevState) => ({
      ...prevState,
      [type]: file,
    }));

    if (type === "Banner") {
      setBannerUrl(file.name);
    } else {
      setProfilePicUrl(file.name);
    }
  };

  async function handleSignUpSubmit(event) {
    event.preventDefault();
    if (signUpFormData.Password !== signUpFormData.RepeatPassword) {
      setSignUpMessage("Passwords Need to Match");

      setTimeout(() => {
        setSignUpMessage("");
      }, 5000);

      return;
    }

    if (
      !signUpFormData.Password ||
      !signUpFormData.RepeatPassword ||
      !signUpFormData.UserName ||
      !signUpFormData.FirstName ||
      !signUpFormData.LastName ||
      !signUpFormData.Email ||
      !signUpFormData.Age
    ) {
      setSignUpMessage("Passwords Fill Out All forms");

      setTimeout(() => {
        setSignUpMessage("");
      }, 5000);

      return;
    }

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify(signUpFormData),
      });

      if (response.status === 201) {
        setShowingCreateProfile(true);
        return;
      } else if (response.status === 400) {
        setSignUpMessage("UserName already exists");
        return;
      } else if (response.status === 409) {
        setSignUpMessage("Email already exists");
        return;
      } else {
        console.log("Failed:", response.status);
        return;
      }
    } catch (error) {
      console.log("Error:", error);
    }

    setTimeout(() => {
      return setSignUpMessage("");
    }, 5000);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignUpFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleLogInChange = (e) => {
    const { name, value } = e.target;
    setLogInFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const validSections = new Set(["ratings", "profile", "settings", "account"]);

  const isValidSection = validSections.has(activeSection);

  return (
    <>
      {isValidSection && (
        <>
          <TopBar personData={fiveStarFilms || {}} />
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

      {activeSection === "LogOn" && signUpSection === "LogOn" && (
        <section className={styles["log-in-main"]}>
          <nav className={styles["log-in-window"]}>
            <h1 className={styles["window-header"]}>
              Welcome Back to Movie Stuff
            </h1>
            <form className={styles["sign-up-form"]}>
              <div className={styles["input-group"]}>
                <label htmlFor="username" className={styles["input-label"]}>
                  UserName
                </label>
                <input
                  type="text"
                  id="username"
                  name="UserName"
                  className={styles["input-field"]}
                  onChange={handleLogInChange}
                  placeholder="Choose a username"
                />
              </div>
              <div className={styles["input-group"]}>
                <label htmlFor="password" className={styles["input-label"]}>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="Password"
                  className={styles["input-field"]}
                  onChange={handleLogInChange}
                  placeholder="Enter password"
                />
                <Link
                  className={styles["forgot-password-link"]}
                  href="/AccountPage/ForgotPassword"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className={styles["submit-container"]}>
                <button
                  type="submit"
                  className={styles["submit-button"]}
                  onClick={handleLogInSubmit}
                >
                  Log In
                </button>
              </div>
            </form>
            <h3 className={styles["bottom-text"]}>{signUpMessage}</h3>
            <p className={styles["sign-in-prompt"]}>
              Don&#39;t have an account?{" "}
              <span
                className={styles["sign-in-link"]}
                onClick={() => setSignUpSection("SignUp")}
              >
                Sign up
              </span>
            </p>
          </nav>
        </section>
      )}
      {activeSection === "LogOn" && signUpSection === "SignUp" && (
        <div className={styles["sign-up-main"]}>
          <nav
            className={styles["sign-up-window"]}
            style={{ display: showingCreateProfile ? "none" : "grid" }}
          >
            <h1 className={styles["window-header"]}>Welcome to Movie Stuff</h1>
            <form
              className={styles["sign-up-form"]}
              onSubmit={handleSignUpSubmit}
            >
              <div className={styles["input-group"]}>
                <label htmlFor="first-name" className={styles["input-label"]}>
                  First Name
                </label>
                <input
                  type="text"
                  id="first-name"
                  name="FirstName"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Enter your first name"
                />
              </div>
              <div className={styles["input-group"]}>
                <label htmlFor="surname" className={styles["input-label"]}>
                  Surname
                </label>
                <input
                  type="text"
                  id="surname"
                  name="LastName"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Enter your surname"
                />
              </div>
              <div className={styles["input-group"]}>
                <label htmlFor="email" className={styles["input-label"]}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="Email"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Enter your email"
                />
              </div>
              <div className={styles["input-group"]}>
                <label htmlFor="username" className={styles["input-label"]}>
                  UserName
                </label>
                <input
                  type="text"
                  id="username"
                  name="UserName"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Choose a username"
                />
              </div>
              <div className={styles["input-group"]}>
                <label htmlFor="username" className={styles["input-label"]}>
                  Age
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  id="age"
                  name="Age"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Enter your age"
                />
              </div>
              <div className={styles["input-group"]}>
                <label htmlFor="password" className={styles["input-label"]}>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="Password"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Create a password"
                />
              </div>
              <div className={styles["input-group"]}>
                <label
                  htmlFor="repeat-password"
                  className={styles["input-label"]}
                >
                  Repeat Password
                </label>
                <input
                  type="password"
                  id="repeat-password"
                  name="RepeatPassword"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Repeat your password"
                />
              </div>
              <button type="submit" className={styles["submit-button"]}>
                Create Account
              </button>{" "}
            </form>
            <h3 className={styles["bottom-text"]}>{signUpMessage}</h3>
            <p className={styles["sign-in-prompt"]}>
              Already have an account?{" "}
              <span
                className={styles["sign-in-link"]}
                onClick={() => setSignUpSection("LogOn")}
              >
                Log In
              </span>
            </p>
          </nav>

          <form
            className={styles["profile-section"]}
            style={{ display: showingCreateProfile ? "grid" : "none" }}
            onSubmit={(e) => handleSubmit(e)}
          >
            <h2 className={styles["section-header"]}>Create Your Profile</h2>

            <div className={styles["profile-pic-upload"]}>
              <label
                htmlFor="profile-pic-upload"
                className={styles["upload-label"]}
              >
                Upload Profile Picture
              </label>
              <div className={styles["profile-pic-placeholder"]}>
                <img
                  src={profilePicUrl}
                  alt="Profile Picture"
                  className={styles["profile-pic-image"]}
                  // width={100}
                  // height={100}
                />
              </div>
              <input
                type="file"
                id="profile-pic-upload"
                className={styles["upload-input"]}
                onChange={(e) => handleImageUpload("ProfilePicture", e)}
              />
            </div>
            <h3 className={styles["bottom-text"]}>{signUpMessage}</h3>

            <button type="submit" className={styles["submit-button"]}>
              Create Profile
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default AccountPageMain;

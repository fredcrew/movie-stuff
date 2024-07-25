"use client";

import React, { useState, useEffect } from "react";
import styles from "./AccounPageMain.module.css";
import ProfilePicture from "../../Media/Oppenheimer.jpg";
import Poster from "../../Media/Oppenheimer.jpg";
import Banner from "../../Media/MovieStuffBanner.png";
import ProfileSection from "./Sections/MyProfileSection";
import MyAccountSection from "./Sections/MyAccountSection";
import MyRatedSection from "./Sections/MyRatedSection";
import SettingsSection from "./Sections/SettingsSection";
import { checkLoginStatus } from "../../Fetches/MongoDBPosts";
import { useApi } from "../../Functions/APIContext";

import Image from "next/image";
import Link from "next/link";

function AccountPageMain() {
  const [activeSection, setActiveSection] = useState("LogOn");
  const [signUpSection, setSignUpSection] = useState("LogOn");
  const [bannerUrl, setBannerUrl] = useState(Banner);
  const [profilePicUrl, setProfilePicUrl] = useState(ProfilePicture);
  const [signUpMessage, setSignUpMessage] = useState("");

  const { user } = useApi();

  console.log(user);

  useEffect(() => {
    const fetchLoginStatus = async () => {
      try {
        const status = await checkLoginStatus();

        setActiveSection(status === "My Profile" ? "My Profile" : "LogOn");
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
        setActiveSection("My Profile");
        const responseData = await response.json();
        document.cookie = `token=${responseData.token}; Path=/; Max-Age=${
          60 * 60 * 24 * 7
        }; SameSite=Strict; Secure`;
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

  const [signUpFormData, setSignUpFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    UserName: "",
    Password: "",
    RepeatPassword: "",
    Banner: "",
    ProfilePicture: "",
  });

  const [logInFormData, setLogInFormData] = useState({
    UserName: "",
    Password: "",
  });

  const handleBannerUpload = (event) => {
    const file = event.target.files[0];
    const url = URL.createObjectURL(file);
    setBannerUrl(url);
    setSignUpFormData((prevState) => ({
      ...prevState,
      Banner: url,
    }));
  };

  const handleProfilePicUpload = (event) => {
    const file = event.target.files[0];
    const url = URL.createObjectURL(file);
    setProfilePicUrl(url);
    setSignUpFormData((prevState) => ({
      ...prevState,
      ProfilePicture: url,
    }));
  };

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

  const components = {
    "My Profile": <ProfileSection />,
    "My Account": <MyAccountSection />,
    "My Rated": <MyRatedSection user={user ? user.userName : user} />,
    Settings: <SettingsSection />,
  };

  return (
    <>
      {activeSection !== "LogOn" && (
        <main className={styles["main-section"]}>
          <aside className={styles["side-menu"]}>
            <div className={styles["account-name-picture"]}>
              <Image
                src={ProfilePicture}
                alt="Profile Picture"
                className={styles["profile-picture"]}
                width={100}
                height={100}
              />
              <h1 className={styles["account-name"]}>
                {user ? user.userName : "Welcome Back"}
              </h1>
            </div>
            <div className={styles["ul"]}>
              <button
                className={`${styles.li} ${
                  activeSection === "My Profile" ? styles.liActive : ""
                } ${styles.liHover}`}
                onClick={() => setActiveSection("My Profile")}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveSection("My Account")}
                className={`${styles.li} ${
                  activeSection === "My Account" ? styles.liActive : ""
                } ${styles.liHover}`}
              >
                Account
              </button>
              <button
                onClick={() => setActiveSection("My Rated")}
                className={`${styles.li} ${
                  activeSection === "My Rated" ? styles.liActive : ""
                } ${styles.liHover}`}
              >
                Rated
              </button>
              <button
                className={`${styles.li} ${
                  activeSection === "Settings" ? styles.liActive : ""
                } ${styles.liHover}`}
                onClick={() => setActiveSection("Settings")}
              >
                Settings
              </button>
            </div>
          </aside>

          <nav className={styles["rhs-section"]}>
            {components[activeSection]}
          </nav>
        </main>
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
              Don&#39;t have an account?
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
          <nav className={styles["sign-up-window"]}>
            <h1 className={styles["window-header"]}>Welcome to Movie Stuff</h1>
            <form className={styles["sign-up-form"]}>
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
              <div className={styles["submit-container"]}></div>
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

          <div className={styles["profile-section"]}>
            <h2 className={styles["section-header"]}>Create Your Profile</h2>

            <div className={styles["banner-upload"]}>
              <label htmlFor="banner-upload" className={styles["upload-label"]}>
                Upload Banner
              </label>
              <div className={styles["banner-placeholder"]}>
                {bannerUrl ? (
                  <Image
                    src={bannerUrl}
                    alt="Banner"
                    className={styles["banner-image"]}
                    width={100}
                    height={100}
                  />
                ) : (
                  <Image
                    src={Poster}
                    alt="Banner"
                    className={styles["banner-image"]}
                    width={100}
                    height={100}
                  />
                )}
              </div>
              <input
                type="file"
                className={styles["upload-input"]}
                onChange={handleBannerUpload}
              />
            </div>

            <div className={styles["profile-pic-upload"]}>
              <label
                htmlFor="profile-pic-upload"
                className={styles["upload-label"]}
              >
                Upload Profile Picture
              </label>
              <div className={styles["profile-pic-placeholder"]}>
                {profilePicUrl ? (
                  <Image
                    src={profilePicUrl}
                    alt="Banner"
                    className={styles["profile-pic-image"]}
                    width={100}
                    height={100}
                  />
                ) : (
                  <Image
                    src={Poster}
                    alt="Banner"
                    className={styles["profile-pic-image"]}
                    width={100}
                    height={100}
                  />
                )}
              </div>
              <input
                type="file"
                id="profile-pic-upload"
                className={styles["upload-input"]}
                onChange={handleProfilePicUpload}
              />
            </div>
            <button
              type="submit"
              className={styles["submit-button"]}
              onClick={() => handleSignUpSubmit(signUpFormData)}
            >
              Create Account
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AccountPageMain;

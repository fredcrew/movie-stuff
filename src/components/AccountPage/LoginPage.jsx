import React, { useEffect, useState } from "react";
import { uploadFiles } from "@/Functions/UploadFile";
import Link from "next/link";
import styles from "./LoginPage.module.css";
import ProfilePicture from "../UserImages/ProfilePicture";

function LoginPage({ activeSection, signUpSection, setSignUpSection }) {
  const [profilePicUrl, setProfilePicUrl] = useState();
  const [signUpMessage, setSignUpMessage] = useState("");
  const [showingCreateProfile, setShowingCreateProfile] = useState(false);

  const [images, setImages] = useState({
    ProfilePicture: null,
  });

  const [signUpFormData, setSignUpFormData] = useState({
    FullName: "",
    Email: "",
    UserName: "",
    Password: "",
    RepeatPassword: "",
  });

  const [logInFormData, setLogInFormData] = useState({
    UserName: "",
    Password: "",
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await uploadFiles(images, signUpFormData.UserName);

    if (result.Message === "worked") {
      setSignUpMessage("Success, now please log on");
    } else {
      console.error("Failed to upload files");
    }
  };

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
        window.location.href = "/";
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

    setProfilePicUrl(URL.createObjectURL(file));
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
      !signUpFormData.FullName ||
      !signUpFormData.Email
    ) {
      setSignUpMessage("Fill Out All forms");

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
        return;
      }
    } catch (error) {
      console.log("Error:", error);
    }

    setTimeout(() => {
      return setSignUpMessage("");
    }, 5000);
  }

  return (
    <>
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
                  Full Name
                </label>
                <input
                  type="text"
                  id="full-name"
                  name="FullName"
                  onChange={handleChange}
                  className={styles["input-field"]}
                  placeholder="Enter your Full name"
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
              <button type="submit" className={styles["submit-button"]}>
                Create Account
              </button>{" "}
            </form>
            {signUpMessage && (
              <h3 className={styles["bottom-text"]}>{signUpMessage}</h3>
            )}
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

          {showingCreateProfile && (
            <form
              className={styles["profile-section"]}
              onSubmit={(e) => handleSubmit(e)}
            >
              <h2
                className={styles["section-header"]}
                style={{ marginBottom: "0px" }}
              >
                Upload Profile Picture
              </h2>

              <div className={styles["profile-pic-upload"]}>
                <div className={styles["profile-pic-placeholder"]}>
                  {profilePicUrl ? (
                    <img
                      src={profilePicUrl}
                      alt="Profile Picture"
                      className={styles["profile-pic-image"]}
                    />
                  ) : (
                    <div className={styles["profile-pic-image"]}>
                      <ProfilePicture
                        user={{
                          ProfilePicture: "",
                          firstName: signUpFormData.FullName.split(" ")[0],
                          lastName: signUpFormData.FullName.split(" ")
                            .slice(1)
                            .join(" "),
                        }}
                        HEIGHT={120}
                        fontSize={70}
                      />
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  id="profile-pic-upload"
                  className={styles["upload-input"]}
                  onChange={(e) => handleImageUpload("ProfilePicture", e)}
                />
              </div>
              <label
                htmlFor="profile-pic-upload"
                className={styles["upload-label"]}
              >
                Upload New Profile Picture
              </label>
              {signUpMessage && (
                <h3 className={styles["bottom-text"]}>{signUpMessage}</h3>
              )}

              <button type="submit" className={styles["submit-button"]}>
                Create Profile
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}

export default LoginPage;

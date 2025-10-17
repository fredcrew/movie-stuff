import React, { useEffect, useState } from "react";
import { uploadFiles } from "@/Functions/UploadFile";
import Link from "next/link";
import styles from "./LoginPage.module.css";
import ProfilePicture from "../UserImages/ProfilePicture";
import TermsAndConditions from "./termAndCond";

function LoginPage({ activeSection, signUpSection, setSignUpSection }) {
  const [profilePicUrl, setProfilePicUrl] = useState();
  const [signUpMessage, setSignUpMessage] = useState("");
  const [showingCreateProfile, setShowingCreateProfile] = useState(false);

  const [imageUri, setImageUri] = useState(null);
  const [filename, setFileName] = useState("");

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

  const [isChecked, setIsChecked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setImageUri(file);

    const fileName = file.name;
    setFileName(fileName);

    setProfilePicUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageUri) {
      window.location.href = "/AccountPage";
      return;
    }

    try {
      const res = await fetch(`/api/newProfPic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: filename,
          UserName: signUpFormData.UserName,
        }),
      });

      const { uploadUrl, storagePath } = await res.json();

      const fileBlob = await imageUri.arrayBuffer();

      await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "image/jpeg" },
        body: fileBlob,
      });

      const response = await fetch(
        `/api/manageUserImages?UserName=${signUpFormData.UserName}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ProfilePicture: storagePath }),
        }
      );

      if (response.status === 200) {
        alert("Success!");
        window.location.href = "/AccountPage";
      }
    } catch (error) {
      alert("Upload failed");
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
        alert("Account Created. Please choose a profile picture.");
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
              <div style={{ display: "flex", alignItems: "center" }}>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => setIsChecked(e.target.checked)}
                  style={{ marginRight: "8px" }}
                />
                <span
                  onClick={() => setIsModalOpen(true)}
                  style={{ cursor: "pointer" }}
                >
                  I agree to the{" "}
                  <span
                    style={{ color: "#0A84FF", textDecoration: "underline" }}
                  >
                    Terms and Conditions
                  </span>
                </span>

                {isModalOpen && (
                  <div
                    style={{
                      position: "fixed",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      background: "white",
                      padding: "20px",
                      border: "1px solid #ccc",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                      zIndex: 1000,
                    }}
                  >
                    <h2>Terms and Conditions</h2>
                    <p>Here you can put your terms and conditions text...</p>
                    <button onClick={() => setIsModalOpen(false)}>Close</button>
                  </div>
                )}
              </div>
              <button
                type="submit"
                className={styles["submit-button"]}
                disabled={!isChecked}
              >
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

          {isModalOpen && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)", // overlay
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
              }}
            >
              <div
                style={{
                  background: "white",
                  borderRadius: "8px",
                  width: "80%",
                  maxWidth: "600px",
                  maxHeight: "80%",
                  overflowY: "auto", // makes it scrollable
                  padding: "20px",
                  position: "relative",
                }}
              >
                <TermsAndConditions />

                <button
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    marginTop: "20px",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "5px",
                    background: "#0A84FF",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}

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
                  onChange={(e) => handleImageUpload(e)}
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
                {imageUri ? "Create Profile" : "Set to default Profile Picture"}
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}

export default LoginPage;

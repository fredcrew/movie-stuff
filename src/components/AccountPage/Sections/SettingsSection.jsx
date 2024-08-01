"use client";

import React, { useState, useEffect, useCallback } from "react";
import styles from "./SettingsSection.module.css";
const token = "ghyuik";
import CryptoJS from "crypto-js";
import Error from "next/error";
import { uploadFiles } from "@/Functions/UploadFile";
const key = "dfregfdrfa";

function SettingsSection({ user }) {
  const [newFirstName, setNewFirstName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newEmailName, setNewEmailName] = useState("");
  const [valueToChange, setValueToChange] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [images, setImages] = useState({
    ProfilePicture: null,
    Banner: null,
  });

  const handleImageUpload = (type, event) => {
    const file = event.target.files[0];
    console.log(file);

    setImages((prevState) => ({
      ...prevState,
      [type]: file,
    }));
  };

  const handleUpdateImages = async () => {
    if (images.Banner === null && images.ProfilePicture === null) {
      return;
    }
    const result = await uploadFiles(images, user);
    if (result.Message === "worked") {
      alert("Success, please reload to view");
    } else {
      alert("Error Occured");
    }
  };

  const handleDefaultUpload = async (type, e) => {
    e.preventDefault();
    let fields = {
      ProfilePicture: null,
      Banner: null,
    };

    if (type in fields) {
      fields[type] = "";
    }

    const result = await uploadFiles(fields, user);

    if (result.Message === "worked") {
      alert("Success, please reload to view");
    } else {
      alert("Error Occured");
    }
  };

  const encryptData = (data) => {
    return CryptoJS.AES.encrypt(data, key).toString();
  };

  const changeUserDetails = useCallback(async () => {
    let body = {};

    try {
      if (valueToChange === "FirstName" && newFirstName !== "") {
        body = {
          valueToChange: "FirstName",
          newValue: encryptData(newFirstName),
        };
      } else if (valueToChange === "LastName" && newLastName !== "") {
        body = {
          valueToChange: "LastName",
          newValue: encryptData(newLastName),
        };
      } else if (valueToChange === "Email" && newEmailName !== "") {
        body = { valueToChange: "Email", newValue: encryptData(newEmailName) };
      } else {
        throw new Error("No valid change detected");
      }

      const response = await fetch("/api/changeUserDetails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (response.status === 200) {
        alert("Successfully Changed Details");
      } else {
        alert("Error Occurred");
      }
    } catch (error) {
      console.log("Error:", error.message);
    }
  }, [valueToChange, newFirstName, newLastName, newEmailName]);

  useEffect(() => {
    if (valueToChange !== "") {
      changeUserDetails();
    }
  }, [valueToChange, changeUserDetails]);

  const changePassword = async () => {
    const body = {
      oldPassword,
      newPassword,
    };

    try {
      if (oldPassword !== "" && newPassword !== "") {
        const response = await fetch("/api/changePassword", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        });

        if (response.status === 200) {
          alert("Password Changed");
        } else if (response.status === 401) {
          alert("Wrong Password, please try again");
        } else {
          alert("Error Occured, please try again later");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogOut = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/logOut");

      window.location.href = "/AccountPage";
    } catch (error) {
      console.log("dff", error);
    }
  };

  const deleteAccount = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/deleteAccount", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      if (response.status === 200) {
        window.location.href = "/";
      } else if (response.status === 400) {
        alert("Wrong Password");
      } else {
        alert("Error Occured, please try later");
      }
    } catch (error) {
      console.log(Error);
    }
  };

  return (
    <>
      <main className={styles["settings-section"]}>
        <h1 className={styles["settings-title"]}>Settings</h1>
        <form className={styles["settings-form"]}>
          <div className={styles["form-group"]}>
            <label htmlFor="first-name">Change First Name</label>
            <input
              type="text"
              id="first-name"
              name="first-name"
              placeholder="Enter your new first name"
              onChange={(e) => setNewFirstName(e.target.value)}
            />
            <button
              type="button"
              className={styles["change-button"]}
              onClick={() => {
                setValueToChange("FirstName");
              }}
            >
              Change First Name
            </button>
          </div>
          <div className={styles["form-group"]}>
            <label htmlFor="last-name">Change Last Name</label>
            <input
              type="text"
              id="last-name"
              name="last-name"
              placeholder="Enter your new last name"
              onChange={(e) => setNewLastName(e.target.value)}
            />
            <button
              type="button"
              className={styles["change-button"]}
              onClick={() => {
                setValueToChange("LastName");
              }}
            >
              Change Last Name
            </button>
          </div>
          <div className={styles["form-group"]}>
            <label htmlFor="email">Change Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your new email"
              onChange={(e) => setNewEmailName(e.target.value)}
            />
            <button
              type="button"
              className={styles["change-button"]}
              onClick={() => {
                setValueToChange("Email");
              }}
            >
              Change Email
            </button>
          </div>

          <div className={styles["form-group"]}>
            <label htmlFor="email">Change Password</label>
            <input
              type="email"
              id="email"
              name="password"
              placeholder="Enter your old Password"
              onChange={(e) => setOldPassword(e.target.value)}
            />
            <input
              type="email"
              id="email"
              name="Password"
              placeholder="Enter New Password"
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button
              type="button"
              className={styles["change-button"]}
              onClick={changePassword}
            >
              Change Password
            </button>
          </div>

          <div className={styles["form-group"]}>
            <label htmlFor="profile-picture">Change Profile Picture</label>
            <input
              type="file"
              id="profile-picture"
              name="profile-picture"
              accept="image/*"
              onChange={(e) => handleImageUpload("ProfilePicture", e)}
            />
            <button
              type="button"
              className={styles["change-button"]}
              onClick={handleUpdateImages}
            >
              Change Profile Picture
            </button>
            <button
              className={styles["change-button-default"]}
              onClick={(e) => handleDefaultUpload("ProfilePicture", e)}
            >
              Set to default
            </button>
          </div>

          <div className={styles["form-group"]}>
            <label htmlFor="banner">Change Banner</label>
            <input
              type="file"
              id="banner"
              name="banner"
              accept="image/*"
              onChange={(e) => handleImageUpload("Banner", e)}
            />
            <button
              type="button"
              className={styles["change-button"]}
              onClick={handleUpdateImages}
            >
              Change Banner
            </button>
            <button
              className={styles["change-button-default"]}
              onClick={(e) => handleDefaultUpload("Banner", e)}
            >
              Set to default
            </button>
          </div>
          <div className={styles["bottom-buttons"]}>
            <button
              className={styles["delete-button"]}
              onClick={(e) => handleLogOut(e)}
            >
              Log Out
            </button>
            <button
              type="button"
              className={styles["delete-button"]}
              onClick={() => setConfirmPassword(true)}
            >
              Delete Account
            </button>
          </div>
        </form>
      </main>

      {confirmPassword && (
        <form className={styles["add-watchlist-section"]}>
          <div className={styles["add-watchlist-content"]}>
            <h2>Please Confirm Password</h2>
            <input
              type="text"
              placeholder="Confirm Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <p>
              In doing this you acknowledge that this will delete all data, and
              it cannot be recovered.
            </p>
            <div className={styles["button-group"]}>
              <button onClick={() => setConfirmPassword(false)}>Cancel</button>
              <button
                className={styles["create-button"]}
                onClick={deleteAccount}
                type="submit"
              >
                Delete Account
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
}

export default SettingsSection;

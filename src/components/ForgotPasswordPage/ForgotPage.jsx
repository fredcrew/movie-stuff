"use client";
import React, { useState, useRef } from "react";
import styles from "./ForgotPage.module.css";

function ForgotPage() {
  const [section, setSection] = useState("sendEmail");
  const [error, setError] = useState("");
  const [enteredOTP, setEnteredOTP] = useState(["", "", "", "", ""]);
  const [email, setEmail] = useState("");
  const [OTP, setOTP] = useState("");
  const [userName, setUserName] = useState("");

  const inputs = useRef([]);

  const generateOTP = () => {
    const otPassword = Math.floor(10000 + Math.random() * 90000);
    setOTP(otPassword);

    return otPassword;
  };

  const sendCode = async () => {
    if (email !== "" && email.includes("@") && userName !== "") {
      setError("");

      try {
        const response = await fetch("/api/sendCode", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, OTP: generateOTP(), userName }),
        });

        if (response.status === 200) {
          setSection("OTPSection");
        } else if (response.status === 404) {
          setError("No user found");
        } else if (response.status === 400) {
          setError("Please Enter valid details");
        } else {
          setError("Error Occured");
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      setError("Please enter valid details.");
    }
  };

  const handleOtpChange = (e, index) => {
    const newOtp = [...OTP];
    newOtp[index] = e.target.value;
    setOTP(newOtp);

    if (e.target.value && index < 4) {
      inputs.current[index + 1].focus();
    }
  };

  return (
    <>
      {section === "sendEmail" && (
        <section className={styles["section"]}>
          <h1>Enter details...</h1>

          <h2>Enter userName...</h2>
          <input
            type="text"
            className={styles["emailInput"]}
            onChange={(e) => setUserName(e.target.value)}
          />
          <h2>Enter Email...</h2>
          <input
            type="text"
            className={styles["emailInput"]}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={sendCode}>Send Verification code</button>
          {error && <p className={styles["error"]}>{error}</p>}
        </section>
      )}

      {section === "OTPSection" && (
        <section className={styles["section"]}>
          <h1>Enter the OTP code sent to your email</h1>
          <div className={styles["otpContainer"]}>
            {enteredOTP.map((digit, index) => (
              <input
                key={index}
                type="text"
                className={styles["otpInput"]}
                value={digit}
                onChange={(e) => handleOtpChange(e, index)}
                ref={(el) => (inputs.current[index] = el)}
                maxLength="1"
              />
            ))}
          </div>
          <button
            onClick={() => {
              setSection("resetPassword");
              setError("");
            }}
          >
            Verify OTP
          </button>
          {error && <p className={styles["error"]}>{error}</p>}
        </section>
      )}

      {section === "resetPassword" && (
        <section className={styles["section"]}>
          <h1>Enter Your New Password</h1>

          <h2>Type Email</h2>
          <input type="text" className={styles["emailInput"]} />

          <h2>Verify Email</h2>
          <input type="text" className={styles["emailInput"]} />

          <button>Change Password</button>
          {error && <p className={styles["error"]}>{error}</p>}
        </section>
      )}
    </>
  );
}

export default ForgotPage;

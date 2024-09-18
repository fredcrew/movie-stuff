import React from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import "./page.css";

function MorePage() {
  return (
    <div id="page">
      <Header />
      <div
        style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}
        className="mainView"
      >
        <h1 style={{ color: "aquamarine" }}>Privacy Policy</h1>
        <p>
          <strong>Effective Date:</strong> 18/09/2024
        </p>

        <h2 style={{ color: "aquamarine" }}>Introduction</h2>
        <p>
          Welcome to Movie Stuff. Your privacy is important to us, and we are
          committed to safeguarding your personal information. This Privacy
          Policy explains what data we collect, how we use it, and your rights
          regarding your personal information when using our website.
        </p>

        <h2 style={{ color: "aquamarine" }}>Information We Collect</h2>
        <p>
          <strong>Personal Information:</strong> When you create an account, we
          collect and store the following personal information:
        </p>
        <ul>
          <li>First and last name (encrypted)</li>
          <li>Username (encrypted)</li>
          <li>Age (encrypted)</li>
          <li>Email address (encrypted)</li>
          <li>Profile picture (encrypted, stored in Firebase)</li>
          <li>Password (hashed and not stored in plaintext)</li>
        </ul>
        <p>
          <strong>Film and Show Ratings:</strong> Any films or shows you rate on
          the website are stored but not encrypted.
        </p>
        <p>
          <strong>Messages:</strong> Messages between users are encrypted.
        </p>

        <h2 style={{ color: "aquamarine" }}>How We Use Your Information</h2>
        <p>We use your personal information to:</p>
        <ul>
          <li>Create and manage your account</li>
          <li>
            Provide you with personalized content and features on the website
          </li>
          <li>Improve your user experience</li>
          <li>
            Facilitate interactions between users, including allowing friends to
            see your name and username
          </li>
        </ul>

        <h2 style={{ color: "aquamarine" }}>Data Security</h2>
        <p>
          We take the protection of your personal information seriously.
          Personal data is encrypted, and your password is stored in a hashed
          format for added security. Your messages are also encrypted to ensure
          privacy.
        </p>

        <h2 style={{ color: "aquamarine" }}>Data Sharing</h2>
        <p>
          We do not share your personal information with any third parties. Only
          users on the website who are your friends can view your name and
          username.
        </p>

        <h2 style={{ color: "aquamarine" }}>Data Storage and Retention</h2>
        <p>
          All collected data is stored in our secure database. When you delete
          your account, all of your personal information, including messages and
          ratings, is deleted from our database immediately.
        </p>

        <h2 style={{ color: "aquamarine" }}>Changes to Your Information</h2>
        <p>
          You may update or change your personal information (except for your
          age) at any time through your account settings.
        </p>

        <h2 style={{ color: "aquamarine" }}>Children's Privacy</h2>
        <p>
          This website is not intended for users under the age of 13, and we do
          not specifically design content for children. We do not knowingly
          collect data from children without parental consent.
        </p>

        <h2 style={{ color: "aquamarine" }}>Updates to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. In the event of a
          significant change, we will notify you via a notice on our website.
          Please review this Privacy Policy periodically to stay informed of any
          changes.
        </p>

        <h2 style={{ color: "aquamarine" }}>Contact Us</h2>
        <p>
          If you have any questions or concerns regarding your privacy, please
          contact us at:
        </p>
        <p>Email: frederick.virginiacottage@gmail.com</p>
      </div>
      <Footer />
    </div>
  );
}

export default MorePage;

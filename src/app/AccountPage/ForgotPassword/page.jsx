import React from "react";
import Header from "@/components/Header/Header";
import ForgotPage from "@/components/ForgotPasswordPage/ForgotPage";
import Footer from "@/components/Footer/Footer";
import "./page.css";

function ForgotPassword() {
  return (
    <div id="forgotP">
      <Header />
      <ForgotPage />
      <Footer />
    </div>
  );
}

export default ForgotPassword;

import React from "react";
import Header from "../../../components/Header/Header";
import Footer from "../../../components/Footer/Footer";
import StatsPage from "@/components/AccountPage/StatsPage/statsPage";
import "./page.css";

function StatsPageWhole() {
  return (
    <div className="stats">
      <Header />
      <StatsPage />
      <Footer />
    </div>
  );
}

export default StatsPageWhole;

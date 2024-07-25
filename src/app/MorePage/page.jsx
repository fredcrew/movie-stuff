import React from "react";
import Header from "@/components/Header/Header";
import MorePageMain from "@/components/MorePage/MorePage";
import Footer from "@/components/Footer/Footer";
import "./page.css";

function MorePage({ searchParams }) {
  return (
    <div id="page">
      <Header />
      <MorePageMain
        mediaId={searchParams.mediaId}
        mediaType={searchParams.mediaType}
        type={searchParams.type}
      />
      <Footer />
    </div>
  );
}

export default MorePage;

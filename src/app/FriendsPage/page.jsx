import React from "react";
import Header from "../../components/Header/Header";
import FriendsMain from "../../components/FriendsPage/FriendsMain";
import Footer from "../../components/Footer/Footer";
import "./page.css";

function FriendsPage() {
  return (
    <div id="friendsPage">
      <Header />
      <FriendsMain />
      <Footer />
    </div>
  );
}

export default FriendsPage;

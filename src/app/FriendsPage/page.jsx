import React from "react";
import Header from "../../components/Header/Header";
import FriendsMain from "../../components/FriendsPage/FriendsMain";
import "./page.css";

function FriendsPage() {
  return (
    <div id="friendsPage">
      <Header />
      <FriendsMain />
    </div>
  );
}

export default FriendsPage;

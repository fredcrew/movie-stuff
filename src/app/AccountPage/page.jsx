import React from "react";
import "./page.css";
import Header from "../../components/Header/Header";
// import AccountPageMain from "../../components/AccountPage/AccountPageMain";
import AccountPageMain from "@/components/AccountPage2/AccountPageMain";
import Footer from "../../components/Footer/Footer";
import { ApiProvider } from "../../Functions/APIContext";

function AccountPage() {
  return (
    <div id="accountpage">
      <Header />
      <ApiProvider>
        <AccountPageMain />
      </ApiProvider>
      <Footer />
    </div>
  );
}

export default AccountPage;

import React from "react";
import Header from "../../components/Header/Header";
import Discover from "../../components/DiscoverPage/Discover";
import Footer from "../../components/Footer/Footer";
import styles from "./page.module.css";

function DiscoverPage() {
  return (
    <div className={styles.discoverPage}>
      <Header />
      <Discover />
      <Footer />
    </div>
  );
}

export default DiscoverPage;

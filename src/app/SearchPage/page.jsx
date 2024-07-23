import React from "react";
import Header from "../../components/Header/Header";
import SearchPageMain from "../../components/SearchPage/SearchPage";
import Footer from "../../components/Footer/Footer";
import "./page.css";

function SearchPage() {
  return (
    <div id="searchPage">
      <Header />
      <SearchPageMain />
      <Footer />
    </div>
  );
}

export default SearchPage;

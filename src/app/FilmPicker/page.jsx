import React from "react";
import "./page.css";
import Header from "../../components/Header/Header";
import FilmPickerMain from "../../components/FilmPickerPage/FilmPicker";
import Footer from "../../components/Footer/Footer";

function page() {
  return (
    <div id="filmPicker">
      <Header />
      <FilmPickerMain />
      <Footer />
    </div>
  );
}

export default page;

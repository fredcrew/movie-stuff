import React from "react";
import "./page.css";
import Header from "../../components/Header/Header";
import TriviaMain from "../../components/TriviaPage/Trivia";
import Footer from "../../components/Footer/Footer";

function Trivia() {
  return (
    <div id="triviaPage">
      <Header />
      <TriviaMain />
      <Footer />
    </div>
  );
}

export default Trivia;

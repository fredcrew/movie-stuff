import React from "react";
import "./Home.css";
import Link from "next/link";
import { checkIfUser } from "@/Fetches/isThereAUser";

async function BackgroundImage() {
  const isThereUser = await checkIfUser();

  return (
    <>
      <img
        src="/mickey17.jpg"
        alt="Movie Stuff Film of the week"
        className="background-image"
      />

      <h1 className="movie-title">Mickey 17</h1>

      {!isThereUser && (
        <Link className="join-button" href="/AccountPage">
          Join Movie Stuff for free!
        </Link>
      )}
    </>
  );
}

export default BackgroundImage;

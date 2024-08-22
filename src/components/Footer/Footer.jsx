"use client";
import React from "react";
import "./Footer.css";
import Link from "next/link";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-section">
        <h2>About Us</h2>
        <p>
          We are a platform dedicated to bringing you the latest information and
          entertainment from the world of movies and shows.
        </p>
      </div>
      <div className="footer-section">
        <h2>Quick Links</h2>
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/FriendsPage">Friends</Link>
          </li>
          <li>
            <Link href="/TriviaPage">Trivia</Link>
          </li>
          <li>
            <Link href="/FilmPickerPage">Film Picker</Link>
          </li>
          <li>
            <Link href="/AccountPage">Account</Link>
          </li>
        </ul>
      </div>

      <div className="footer-section">
        <h2>Data Attribution</h2>
        <p>
          Media data provided by{" "}
          <Link
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "lightblue" }}
          >
            The Movie Database - TMDB
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}

export default Footer;

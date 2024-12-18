"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";
import logo from "../../Media/MSLogoNew.png";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w92";
import { RiAccountCircleLine } from "react-icons/ri";
import { IoSearch } from "react-icons/io5";
import HandleClick from "@/Functions/HandleClick";
import ProfilePicture from "../UserImages/ProfilePicture";

const genres = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

function Header({ background = false }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isScreenSmall, setIsScreenSmall] = useState(false);
  const [user, setUser] = useState(null);
  const [requestedNumber, setRequestedNumber] = useState();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/showAccount", {
          method: "POST",
        });

        if (response.status === 201) {
          const data = await response.json();
          setUser(data.UserData);
        } else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    const getfriendRequestList = async () => {
      try {
        const response = await fetch("/api/getFriendRequestList");

        const data = await response.json();

        if (response.status === 200) {
          setRequestedNumber(data.friends.length);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getfriendRequestList();
  }, []);

  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        if (searchTerm.trim() === "") {
          setSearchResults([]);
          setShowDropdown(false);
          return;
        }

        const response = await fetch(
          `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(
            searchTerm
          )}&api_key=${apiKey}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch search results");
        }

        const data = await response.json();
        const filteredResults = filterPosters(data.results);

        const genreResults =
          searchTerm.length > 1
            ? Object.entries(genres)
                .filter(([_, name]) =>
                  name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map(([id]) => ({
                  id: parseInt(id),
                  isGenre: true,
                }))
            : [];

        setSearchResults([...filteredResults, ...genreResults]);
        setShowDropdown(true);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    };

    fetchSearchResults();
  }, [searchTerm]);

  const filterPosters = (searchResults) => {
    const withoutPoster = searchResults.filter((result) => result.poster_path);
    return withoutPoster.slice(0, 5);
  };

  const handleSearch = () => {
    if (searchTerm.trim() !== "") {
      window.location.href = `/SearchPage?searchTerm=${encodeURIComponent(
        searchTerm
      )}`;
      setSearchTerm("");
      setShowDropdown(false);
    }
  };

  const handleSearchKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const response = await fetch("/api/showAccount", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          setIsLoggedIn(false);
        } else {
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };
    checkLoginStatus();
  }, []);

  const handleSearchIconClick = () => {
    setShowSearchBar(true);
    searchInputRef.current.focus();
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 800) {
        setIsScreenSmall(false);
        setShowMobileMenu(false);
        setShowSearchBar(true);
      } else {
        setShowSearchBar(false);
        setShowMobileMenu(false);
        setIsScreenSmall(true);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setShowMobileMenu((prev) => !prev);
  };

  return (
    <>
      <header
        className={styles.header}
        style={{
          backgroundImage: background
            ? "url('/MoanaBackgroundBlurred.jpg')"
            : null,
          boxShadow: background
            ? "0 4px 15px rgba(0, 0, 0, 0.2), 0 0 10px rgba(75, 103, 220, 0.8)"
            : "0 2px 5px rgba(0, 0, 0, 0.2), 0 0 5px rgba(60, 123, 205, 0.3)",
        }}
      >
        <div className={styles["inner-header"]}>
          <Link href="/">
            <Image
              src={logo}
              alt="Movie Stuff"
              className={styles["header-logo"]}
              width={60}
              height={40}
            />
          </Link>
          <div
            className={
              showMobileMenu
                ? `${styles["mobile-link-active"]}`
                : `${styles["header-links"]}`
            }
            style={{
              transform: showMobileMenu
                ? isLoggedIn
                  ? "translate(0, 123px)"
                  : "translate(0, 103px)"
                : isScreenSmall
                ? "translate(0, -180px)"
                : "",
            }}
          >
            {isLoggedIn && (
              <Link href="/FriendsPage" className={styles["header-link"]}>
                Friends
              </Link>
            )}
            <Link href="/DiscoverPage" className={styles["header-link"]}>
              Discover
            </Link>
            <Link href="/TriviaPage" className={styles["header-link"]}>
              Trivia
            </Link>
            <Link href="/FilmPicker" className={styles["header-link"]}>
              Film Picker
            </Link>
            {showMobileMenu && (
              <Link href="/AccountPage" className={styles["header-link"]}>
                {user ? "Account" : "LogIn/SignUp"}
              </Link>
            )}
          </div>

          <div className={styles.searchBarContainer}>
            <IoSearch
              className={styles["search-icon"]}
              onClick={handleSearchIconClick}
              style={{
                display: showSearchBar || showMobileMenu ? "none" : "block",
              }}
            />
            <input
              type="text"
              ref={searchInputRef}
              className={`${styles["search-bar"]} ${
                showSearchBar ? styles["search-bar-expanded"] : ""
              }`}
              placeholder="Search..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onKeyDown={handleSearchKeyPress}
            />

            {showDropdown && (
              <div className={styles.searchDropdown} ref={dropdownRef}>
                {searchResults.map((result) => (
                  <Link
                    key={result.id}
                    className={styles.dropdownItem}
                    onClick={() => {
                      if (!result.isGenre) {
                        HandleClick(result.poster_path);
                        setShowDropdown(false);
                      }
                    }}
                    href={
                      result.isGenre
                        ? {
                            pathname: "/SearchPage",
                            query: {
                              isGenre: genres[result.id],
                            },
                          }
                        : {
                            pathname: "/MoviePage",
                            query: {
                              mediaId: result.id,
                              mediaType: result.title ? "movie" : "tv",
                            },
                          }
                    }
                  >
                    {!result.isGenre && (
                      <img
                        src={
                          img_url +
                          (result.poster_path
                            ? result.poster_path
                            : result.profile_path)
                        }
                        alt=""
                        className={styles.resultPoster}
                      />
                    )}

                    <div
                      className={styles.resultDetails}
                      style={{
                        margin: result.isGenre ? "auto" : "",
                      }}
                    >
                      <h1 className={styles.resultTitle}>
                        {result.isGenre
                          ? genres[result.id]
                          : result.title
                          ? result.title
                          : result.name}
                      </h1>
                      <h2 className={styles.resultRelease}>
                        {result.isGenre
                          ? ""
                          : result.release_date
                          ? result.release_date.substring(0, 4)
                          : result.first_air_date
                          ? result.first_air_date.substring(0, 4)
                          : ""}
                      </h2>
                    </div>
                  </Link>
                ))}
                <Link
                  className={styles.searchAllButton}
                  href={{
                    pathname: "/SearchPage",
                    query: { searchTerm },
                  }}
                >
                  Search All
                </Link>
              </div>
            )}
          </div>
          <Link href="/AccountPage" className={styles.logOn}>
            {user ? (
              <div className={styles["profile-picture"]}>
                <ProfilePicture
                  user={user}
                  fontSize={16}
                  HEIGHT={28}
                  notifications={requestedNumber}
                />
              </div>
            ) : (
              <button className={styles["sign-up-button"]}>
                <RiAccountCircleLine />
              </button>
            )}
          </Link>
          <div
            className={
              styles.hamburger + (showMobileMenu ? ` ${styles.cross}` : "")
            }
            onClick={toggleMenu}
          >
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </header>

      <div
        className={showMobileMenu ? `${styles["test"]}` : `${styles[""]}`}
        onClick={() => setShowMobileMenu(false)}
      ></div>
    </>
  );
}

export default Header;

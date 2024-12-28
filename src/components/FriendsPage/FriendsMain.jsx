"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import styles from "./FriendsMain.module.css";
import Messaging from "./Sections/Messaging";
import Profile from "../AccountPage2/Sections/Profile/Profile";
import MyRatedSection from "../AccountPage2/Sections/RatingSection/MyRatedSection";
import AllReviews from "./Sections/AllReviews";
import ProfilePicture from "../UserImages/ProfilePicture";
import TopBar from "../AccountPage2/TopBar";
import useGetFriendData from "@/Fetches/getFriendData";

import { GoHomeFill } from "react-icons/go";
import { GoHome } from "react-icons/go";

import { CiSearch } from "react-icons/ci";

import { FiSend } from "react-icons/fi";
import { BsFillSendFill } from "react-icons/bs";

import { CiSquarePlus } from "react-icons/ci";
import { TiTick } from "react-icons/ti";

function FriendsMain() {
  const sections = ["AllReviews", "Profile", "Reviewed", "Message"];
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownData, setDropdownData] = useState("");
  const [myFriends, setMyFriends] = useState([]);
  const [activeFriend, setActiveFriend] = useState(null);
  const [buttonText, setButtonText] = useState("All");
  const [areMutualFriends, setAreMutualFriends] = useState(false);
  const [isMessagingShowing, setIsMessagingShowing] = useState(false);
  const [userData, setUserData] = useState();
  const [windowWidth, setWindowWidth] = useState(0);
  const [loading, setLoading] = useState(true);

  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [section, setSection] = useState("all");
  const [results, setResults] = useState([]);
  const [searchBarValue, setSearchBarValue] = useState("");
  const [successfulAdd, setSuccessfulAdd] = useState([]);

  useEffect(() => {
    setWindowWidth(window.innerWidth);

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (buttonText === "Message") {
      setIsMessagingShowing(true);
    } else {
      setIsMessagingShowing(false);
    }
  }, [buttonText]);

  const handleButtonClick = () => {
    setActiveSectionIndex((activeSectionIndex + 1) % sections.length);
    setButtonText(
      activeSectionIndex === 0
        ? "Profile"
        : activeSectionIndex === 1
        ? "Reviews"
        : activeSectionIndex === 3
        ? "All"
        : "Message"
    );
  };

  const handleAddFriend = async (username, user) => {
    try {
      const response = await fetch(`/api/addFriendName?friendName=${user}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 201) {
        setSuccessfulAdd((prevState) => [...prevState, username]);
      } else if (response.status === 402) {
        alert("Error Occured");
      }
    } catch (error) {
      console.error("Error stringifying dropdownData:", error);
    }
  };

  const handleSubmit = (event) => {
    if (event.keyCode === 13) {
      setShowDropdown(true);
      getFriendName(event.target.value);
    }
  };

  const handleChange = (event) => {
    if (event.target.value === "") {
      setShowDropdown(false);
    }

    getFriendName(event.target.value);
  };

  const getFriendName = async (searchValue) => {
    setSearchBarValue(searchValue);

    try {
      const response = await fetch(
        `/api/getFriendName?searchValue=${searchValue}`
      );

      const data = await response.json();

      if (response.status === 200) {
        setResults(data.users);
      } else {
        setResults([]);
      }
    } catch (error) {
      setResults([]);
    }
  };

  useEffect(() => {
    const getMyFriends = async () => {
      try {
        const response = await fetch("/api/getMyFriends", {
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (response.status === 200) {
          const acceptedFriends = data.MyFriends.filter(
            (friend) => friend.AcceptedRequest
          );

          setMyFriends(acceptedFriends);

          if (acceptedFriends.length > 0) {
            setActiveFriend(acceptedFriends[0].friendUserName);
          }
        }
      } catch (error) {
        console.log(error);
      }
    };

    getMyFriends();
  }, []);

  const handleFriendClick = useCallback((friend) => {
    setActiveFriend(friend.friendUserName);
    setIsMessagingShowing(false);
  }, []);

  useEffect(() => {
    const checkIfMutualFriends = async () => {
      const response = await fetch(
        `/api/checkIfMutualFriends?activeFriend=${activeFriend}`
      );

      if (response.status === 201) {
        setAreMutualFriends(true);
      } else {
        setAreMutualFriends(false);
      }
    };
    checkIfMutualFriends();
  }, [activeFriend]);

  useEffect(() => {
    const getUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");

        if (response.status === 201) {
          const data = await response.json();
          setUserData(data);
          setLoading(false);
        } else {
          setUserData(null);
          setLoading(false);
        }
      } catch (error) {
        setUserData(null);
        setLoading(false);
      }
    };
    getUserData();
  }, []);

  const [friendData, setFriendData] = useState(null);
  const [recentReviews, setRecentReviews] = useState([]);
  const [fiveStarFilms, setFiveStarFilms] = useState([]);

  // const getFriendData = useGetFriendData(
  //   activeFriend,
  //   setFriendData,
  //   setLoading
  // );

  // useEffect(() => {
  //   if (activeFriend) {
  //     useGetFriendData(activeFriend, setFriendData, setLoading);
  //   }
  // }, [activeFriend]);

  const getFriendData = useGetFriendData(
    activeFriend,
    setFriendData,
    setLoading
  );

  useEffect(() => {
    const fetchFriendData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/getFriendData?friend=${activeFriend}`
        );
        const data = await response.json();

        setFriendData(data);
      } catch (error) {
        console.error("Error fetching friend data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (activeFriend) {
      fetchFriendData();
    }
  }, [activeFriend]);

  if (!loading && !userData) {
    return (
      <div className={styles["centered-title"]}>
        <Link href="/AccountPage" style={{ textDecoration: "none" }}>
          <h1 className={styles["log-in-title"]}>
            Log In or Sign Up to add friends
          </h1>
        </Link>
      </div>
    );
  }

  return (
    <>
      <main className={styles["main"]}>
        <nav className={styles["nav"]}>
          <div
            className={styles["home-button-top-bar"]}
            onClick={() => setSection("all")}
          >
            <GoHomeFill />
          </div>

          {myFriends.length > 0 &&
            myFriends.map((friend) => (
              <div
                className={styles["profile-picture"]}
                key={friend.firstName}
                onClick={() => {
                  {
                    section === "profile"
                      ? setSection("ratings")
                      : setSection("profile");
                  }
                  setActiveFriend(friend.friendUserName);
                }}
              >
                <ProfilePicture user={friend} fontSize={19} />
              </div>
            ))}
        </nav>

        <main className={styles["main"]}>
          <aside
            className={`${styles.aside} ${
              isSearchExpanded ? styles.asideExpanded : ""
            }`}
            style={{
              display:
                windowWidth > 900 &&
                (section === "profile" || section === "ratings")
                  ? "none"
                  : "block",
            }}
          >
            <ul className={styles["ul"]}>
              <li className={styles["li"]} onClick={() => setSection("all")}>
                {" "}
                {section === "all" ? <GoHomeFill /> : <GoHome />}
                <span>All Recents</span>
              </li>
              <li
                className={styles["li"]}
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
              >
                {"   "}

                <CiSearch />
                <span>Search</span>
              </li>
              <li
                className={styles["li"]}
                onClick={() => {
                  setSection("message");
                  setIsSearchExpanded(false);
                }}
              >
                {section === "message" ? <BsFillSendFill /> : <FiSend />}
                <span>Message</span>
              </li>
              <Link href="/AccountPage" className={styles["link"]}>
                <li className={styles["li"]}>
                  <div className={styles["profile-picture-2"]}>
                    <ProfilePicture user={userData} fontSize={13} HEIGHT={22} />
                  </div>
                  <span style={{ position: "relative", top: "2px" }}>
                    My Profile
                  </span>
                </li>
              </Link>
            </ul>
            {isSearchExpanded && (
              <div
                className={`${styles.searchSection} ${
                  isSearchExpanded ? styles.searchSectionExpanded : ""
                }`}
              >
                <input
                  type="text"
                  placeholder="Search"
                  className={styles.searchBar}
                  onKeyUp={handleSubmit}
                  onChange={handleChange}
                  value={searchBarValue}
                />

                <div className={styles["dropdown"]}>
                  {searchBarValue.length > 0 && results.length > 0 ? (
                    results.map((user) => (
                      <div
                        className={styles["dropdown-user"]}
                        key={user.UserName}
                      >
                        <div style={{ display: "flex", alignItems: "center" }}>
                          <ProfilePicture
                            user={user}
                            fontSize={20}
                            HEIGHT={40}
                          />
                          <div className={styles["user-names"]}>
                            <h1>{user.UserName}</h1>
                            <h2>{user.firstName + user.lastName}</h2>
                          </div>
                        </div>
                        {successfulAdd &&
                        successfulAdd.includes(user.UserName) ? (
                          <TiTick className={styles["plus-icon"]} />
                        ) : (
                          <CiSquarePlus
                            className={styles["plus-icon"]}
                            onClick={() => handleAddFriend(user.UserName, user)}
                          />
                        )}
                      </div>
                    ))
                  ) : (
                    <>
                      <h1 className={styles["search-username-title"]}>
                        Search by Username.
                      </h1>
                      <h1 className={styles["search-username-title"]}>
                        Head to your account to accept requests
                      </h1>
                    </>
                  )}
                </div>
              </div>
            )}
          </aside>

          {section === "all" && <AllReviews friends={myFriends} />}

          {section === "message" && (
            <Messaging userData={userData} myFriends={myFriends} />
          )}

          {section === "profile" && (
            <section className={styles["profile-section"]}>
              <Profile loading={loading} friendData={friendData.friendData} />
            </section>
          )}

          {section === "ratings" && (
            <section className={styles["ratings-section"]}>
              <MyRatedSection user={activeFriend} />
            </section>
          )}
        </main>
      </main>

      {/* <div>
        <header className="top-section">
          {userData ? (
            <div className="your-profile-picture">
              <ProfilePicture user={userData} fontSize={22} />
            </div>
          ) : (
            <div></div>
          )}

          <div className="lhs-buttons">
            <button
              onClick={handleButtonClick}
              disabled={myFriends.length === 0}
            >
              {buttonText}
            </button>
          </div>

          <div className="add-friends-section">
            <input
              type="text"
              placeholder="Add friends"
              onKeyUp={handleSubmit}
              onChange={handleChange}
            />

            {showDropdown && (
              <div className="dropdown">
                <div>
                  <h1>{dropdownData}</h1>
                  {dropdownData === "No user found" ? (
                    <div></div>
                  ) : (
                    <button onClick={handleClick}>Add</button>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {myFriends.length > 1 && activeSectionIndex !== 0 && (
          <div className="friend-names">
            {Array.isArray(myFriends) && myFriends.length > 0 ? (
              myFriends.map((friend) => (
                <button
                  className="friend-name"
                  key={friend.friendUserName}
                  onClick={() => handleFriendClick(friend)}
                  style={{
                    backgroundColor:
                      friend.friendUserName !== activeFriend
                        ? "transparent"
                        : "#5A9BD4",
                    border:
                      friend.friendUserName !== activeFriend
                        ? "1px #5A9BD4 solid"
                        : "",
                  }}
                >
                  {friend.friendUserName}
                </button>
              ))
            ) : (
              <h1>No Friends</h1>
            )}
          </div>
        )}
      </div>

      {myFriends.length > 0 ? (
        <div className="bottom-sections">
          <section
            className="main-section"
            style={{
              width: isMessagingShowing
                ? windowWidth < 900
                  ? "0%"
                  : "65%"
                : "100%",
              opacity: isMessagingShowing
                ? windowWidth < 900
                  ? "0"
                  : "1"
                : "1",
              backgroundColor:
                activeSectionIndex === 0 ? "transparent" : "transparent",
            }}
          >
            {sections.map((section, index) => (
              <div
                key={index}
                style={{
                  display: index === activeSectionIndex ? "block" : "none",
                }}
              >
                {section === "AllReviews" && <AllReviews friends={myFriends} />}
                {section === "Profile" && (
                  <>
                    <TopBar personData={fiveStarFilms} />
                    <Profile currentFriend={activeFriend} />
                  </>
                )}

                {section === "Reviewed" && (
                  <>
                    <MyRatedSection user={activeFriend} />
                  </>
                )}
              </div>
            ))}
          </section>
          {isMessagingShowing ? (
            areMutualFriends ? (
              <Messaging activeFriend={activeFriend} />
            ) : (
              <h1 style={{ fontSize: "14px", color: "grey" }}>
                Need to be mutual friends to message
              </h1>
            )
          ) : null}
        </div>
      ) : (
        <h1
          style={{
            textAlign: "center",
            fontSize: "14px",
            color: "grey",
            fontFamily: "sans-serif",
            marginTop: "40px",
          }}
        >
          Add friends to see what they have watched
        </h1>
      )} */}
    </>
  );
}

export default FriendsMain;

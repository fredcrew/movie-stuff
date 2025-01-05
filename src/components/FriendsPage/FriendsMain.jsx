"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./FriendsMain.module.css";
import Messaging from "./Sections/Messaging";
import Profile from "../AccountPage/Sections/Profile/Profile";
import MyRatedSection from "../AccountPage/Sections/RatingSection/MyRatedSection";
import AllReviews from "./Sections/AllReviews";
import ProfilePicture from "../UserImages/ProfilePicture";
import { FaArrowCircleLeft } from "react-icons/fa";

import { GoHomeFill } from "react-icons/go";
import { GoHome } from "react-icons/go";

import { CiSearch } from "react-icons/ci";

import { FiSend } from "react-icons/fi";
import { BsFillSendFill } from "react-icons/bs";

import Search from "./Sections/Search";

function FriendsMain() {
  const [myFriends, setMyFriends] = useState([]);
  const [activeFriend, setActiveFriend] = useState(null);
  const [userData, setUserData] = useState();
  const [windowWidth, setWindowWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [friendData, setFriendData] = useState(null);
  const [section, setSection] = useState("all");

  const changeSection = () => {
    setSection("ratings");
  };

  const handleBackProfile = () => {
    setSection("profile");
  };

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

  useEffect(() => {
    const getUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");

        if (response.status === 200) {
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

  if (loading && !userData) {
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
        <nav
          className={styles["nav"]}
          style={{
            display: section === "search" && windowWidth < 900 ? "none" : "",
          }}
        >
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
            className={styles["aside"]}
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
                onClick={() => setSection("search")}
                style={{
                  opacity:
                    section === "search" && windowWidth < 900 ? "0" : "1",
                }}
              >
                {"   "}

                <CiSearch />
                <span>Search</span>
              </li>
              <li
                className={styles["li"]}
                style={{
                  opacity:
                    section === "search" && windowWidth < 900 ? "0" : "1",
                }}
                onClick={() => {
                  setSection("message");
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
          </aside>

          {section === "search" && <Search />}

          {section === "all" && <AllReviews friends={myFriends} />}

          {section === "message" && (
            <Messaging userData={userData} myFriends={myFriends} />
          )}

          {section === "profile" && (
            <section className={styles["profile-section"]}>
              <Profile
                loading={loading}
                friendData={friendData.friendData}
                isCurrentUser={false}
                smallScreen={windowWidth < 900}
                changeSection={changeSection}
              />
            </section>
          )}

          {section === "ratings" && (
            <section className={styles["ratings-section"]}>
              <button
                className={styles["back-profile"]}
                onClick={() => setSection("profile")}
              >
                <FaArrowCircleLeft
                  style={{
                    position: "relative",
                    top: "2px",
                    transform: "scale(1.2)",
                  }}
                />{" "}
                Back to Profile
              </button>
              <MyRatedSection user={activeFriend} />
            </section>
          )}
        </main>
      </main>
    </>
  );
}

export default FriendsMain;

"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import "./FriendsMain.css";
import Messaging from "./Sections/Messaging";
import Profile from "../AccountPage2/Sections/Profile/Profile";
import MyRatedSection from "../AccountPage2/Sections/RatingSection/MyRatedSection";
import AllReviews from "./Sections/AllReviews";
import ProfilePicture from "../UserImages/ProfilePicture";
import TopBar from "../AccountPage2/TopBar";
import useGetFriendData from "@/Fetches/getFriendData";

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

  const handleClick = async () => {
    try {
      const response = await fetch(
        `/api/addFriendName?friendName=${dropdownData}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        setDropdownData("Added");
      } else if (response.status === 402) {
        setDropdownData("Already Friends");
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
  };

  const getFriendName = async (searchValue) => {
    const response = await fetch(
      `/api/getFriendName?searchValue=${searchValue}`
    );

    if (response.status === 201) {
      setDropdownData(searchValue);
    } else {
      setDropdownData("No user found");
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

  const getFriendData = useGetFriendData(
    activeFriend,
    setFriendData,
    setRecentReviews,
    setFiveStarFilms
  );

  useEffect(() => {
    if (activeFriend) {
      getFriendData(activeFriend);
    }
  }, [activeFriend, getFriendData]);

  if (!loading && !userData) {
    return (
      <div className="centered-title">
        <Link href="/AccountPage" style={{ textDecoration: "none" }}>
          <h1 className="log-in-title">Log In or Sign Up to add friends</h1>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div>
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
      )}
    </>
  );
}

export default FriendsMain;

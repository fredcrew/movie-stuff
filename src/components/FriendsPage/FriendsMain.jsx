"use client";
import React, { useState, useEffect, useCallback } from "react";
import "./FriendsMain.css";
import Poster from "../../Media/Oppenheimer.jpg";
const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";
import Messaging from "./Sections/Messaging";
import Profile from "./Sections/Profile";
import Image from "next/image";
import MyRatedSection from "../AccountPage/Sections/MyRatedSection";
import AllReviews from "./Sections/AllReviews";
import ProfilePicture from "../UserImages/ProfilePicture";

function FriendsMain() {
  const sections = ["AllReviews", "Profile", "Reviewed"];
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [dropdownData, setDropdownData] = useState("");
  const [myFriends, setMyFriends] = useState(null);
  const [activeFriend, setActiveFriend] = useState(null);
  const [friendReviews, setFriendReviews] = useState([]);
  const [buttonText, setButtonText] = useState("All Reviews");
  const [areMutualFriends, setAreMutualFriends] = useState(false);
  const [isMessagingShowing, setIsMessagingShowing] = useState(false);

  const [windowWidth, setWindowWidth] = useState(0);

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

  const handleButtonClick = () => {
    setActiveSectionIndex((activeSectionIndex + 1) % sections.length);
    setButtonText(activeSectionIndex === 0 ? "Review" : "Profile");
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

  const handleFriendClick = (friend) => {
    setActiveFriend(friend.friendUserName);
    setIsMessagingShowing(false);
  };

  async function fetchMovieData(movieId, type) {
    const mediatype = JSON.parse(type);
    const url = `https://api.themoviedb.org/3/${mediatype}/${movieId}?api_key=${APIKEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.error(`Failed to fetch movie data for ID ${movieId}`);
      return null;
    }

    const data = await response.json();
    return data;
  }

  const getFriendReviews = useCallback(
    async (activeFriend) => {
      try {
        const response = await fetch(
          `/api/getFriendReviews?friend=${activeFriend}`
        );
        const data = await response.json();

        if (data.friendReviews.length > 0) {
          const friendReviews = data.friendReviews;
          const reviewsWithDetails = await Promise.all(
            friendReviews.map(async (review) => {
              const movieData = await fetchMovieData(
                review.mediaID,
                review.MediaType
              );
              return {
                movieData,
                review,
              };
            })
          );

          setFriendReviews(reviewsWithDetails);
        } else {
          console.log("wrong");
        }
      } catch (error) {
        console.log(error);
      }
    },
    [fetchMovieData]
  );

  useEffect(() => {
    if (myFriends !== null) {
      getFriendReviews(activeFriend);
    }
  }, [activeFriend, getFriendReviews, myFriends]);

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

  const [userData, setUserData] = useState();

  useEffect(() => {
    const getUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");
        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.log(error);
      }
    };
    getUserData();
  }, []);

  return (
    <>
      <header className="top-section">
        {userData ? (
          <div className="your-profile-picture">
            <ProfilePicture user={userData} fontSize={22} />
          </div>
        ) : (
          <div></div>
        )}

        <div className="lhs-buttons">
          <button onClick={handleButtonClick}>
            {windowWidth > 900
              ? `Click here to change: ${buttonText}`
              : `${buttonText}`}
          </button>
        </div>
        {activeSectionIndex !== 0 ? (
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
              <div>No Friends</div>
            )}
          </div>
        ) : (
          <h1 style={{ color: "cyan", fontSize: "20px" }}>
            Recent Friend Reviews
          </h1>
        )}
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
        {areMutualFriends ? (
          <aside
            className="messaging-toggle"
            onClick={() => setIsMessagingShowing(!isMessagingShowing)}
          >
            <div></div>
            <div></div>
            <div></div>
          </aside>
        ) : (
          <div></div>
        )}
      </header>

      <div className="bottom-sections">
        <section
          className="main-section"
          style={{
            width: isMessagingShowing
              ? windowWidth < 900
                ? "0%"
                : "65%"
              : "100%",
            opacity: isMessagingShowing ? (windowWidth < 900 ? "0" : "1") : "1",
            backgroundColor:
              activeSectionIndex === 0 ? "transparent" : "var(--section-color)",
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
                <Profile currentFriend={activeFriend} />
              )}

              {section === "Reviewed" && (
                <>
                  <MyRatedSection user={activeFriend} />
                </>
              )}
            </div>
          ))}
        </section>
        {isMessagingShowing && <Messaging activeFriend={activeFriend} />}
      </div>
    </>
  );
}

export default FriendsMain;

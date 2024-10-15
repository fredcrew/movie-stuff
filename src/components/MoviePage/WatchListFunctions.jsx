"use client";
import React, { useEffect, useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import styles from "./WatchListFunction.module.css";
import { PiShareFatFill } from "react-icons/pi";
import { enableScroll, disableScroll } from "@/Functions/Scroll";

function WatchListFunctions({ mediaId, mediaType, user }) {
  const [liked, setLiked] = useState(false);
  const [watchlists, setWatchlists] = useState([]);
  const [watchlistCount, setWatchlistCount] = useState(null);
  const [showWatchlistsPopUp, setShowWatchlistsPopUp] = useState(false);
  const [showFriendsPopUp, setShowFriendsPopUp] = useState(false);
  const [myFriends, setMyFriends] = useState([]);
  const [chosenFriend, setChosenFriend] = useState("");
  const [currentPopUpWatchlist, setCurrentPopUpWatchlist] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkWatchlist = async () => {
      try {
        const response = await fetch(`/api/checkWatchlist?mediaId=${mediaId}`);

        const data = await response.json();

        if (response.status === 201) {
          setLiked(true);
          setWatchlistCount(data.count);
        } else if (response.status === 400) {
          setLiked(false);
          setWatchlistCount(data.count);
        } else {
          return;
        }
      } catch (error) {
        console.log(error);
      }
    };
    checkWatchlist();
  }, [mediaId]);

  useEffect(() => {
    const loggedInCheck = async () => {
      try {
        const response = await fetch("/api/showAccount", {
          method: "POST",
        });

        if (response.status === 201) {
          console.log("loggedIn");
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
        }
      } catch (error) {
        setIsLoggedIn(false);
      }
    };
    loggedInCheck();
  }, []);

  const addWatchListFilm = async () => {
    try {
      const response = await fetch(
        `/api/addWatchListFilm?mediaId=${mediaId}&type=${mediaType}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (response.status === 201) {
        setLiked(true);
      } else if (response.status === 400) {
        setWatchlists(data.watchlists);
        setShowWatchlistsPopUp(true);
        disableScroll();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deletefromWatchList = async () => {
    try {
      const response = await fetch(
        `/api/deletefromWatchList?mediaId=${mediaId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        setLiked(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addWithMultipleWatchlist = async () => {
    if (currentPopUpWatchlist === "") {
      return;
    }
    try {
      const response = await fetch(
        `/api/addWithMultipleWatchlist?watchlist=${currentPopUpWatchlist}&type=${mediaType}&mediaId=${mediaId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        setShowWatchlistsPopUp(false);
        enableScroll();
        checkWatchlist();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const heartToggle = () => {
    if (!liked) {
      addWatchListFilm();
    } else {
      deletefromWatchList();
    }
  };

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
      }
    } catch (error) {
      console.log(error);
    }
  };

  const submit = () => {
    const messageToSend = `[${mediaId}, "${mediaType}"]`;

    sendMessage(messageToSend);
  };

  const sendMessage = async (message) => {
    try {
      const response = await fetch("/api/sendMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          activeFriend: chosenFriend,
          isFilm: true,
        }),
      });

      if (response.status === 200) {
        setShowFriendsPopUp(false);
      } else {
        console.log("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <>
      {isLoggedIn && watchlistCount === 0 ? (
        <div className={styles["heart-section"]}>
          <div onClick={heartToggle}>
            {liked ? (
              <FaHeart className={styles.heart} />
            ) : (
              <FaRegHeart className={styles.heart} />
            )}
          </div>
        </div>
      ) : (
        isLoggedIn && (
          <div className={styles["heart-section"]}>
            <div onClick={heartToggle}>
              {liked ? (
                <FaHeart className={styles.heart} />
              ) : (
                <FaRegHeart className={styles.heart} />
              )}
            </div>
            <PiShareFatFill
              className={styles.share}
              onClick={() => {
                setShowFriendsPopUp(true);
                getMyFriends();
                disableScroll();
              }}
            />
          </div>
        )
      )}

      {showWatchlistsPopUp && (
        <section className={styles["pop-up-backdrop"]}>
          <div className={styles["popup-container"]}>
            <h2>Select a Watchlist</h2>
            <div className={styles["watchlist-buttons"]}>
              {watchlists.map((list) => (
                <button
                  key={list}
                  onClick={() => setCurrentPopUpWatchlist(list)}
                  style={{
                    backgroundColor:
                      currentPopUpWatchlist === list ? "navy" : "#3A3A42",
                  }}
                >
                  {list}
                </button>
              ))}
            </div>
            <div className={styles["popup-buttons"]}>
              <button
                onClick={() => {
                  setShowWatchlistsPopUp(false);
                  enableScroll();
                }}
              >
                Cancel
              </button>
              <button
                className={styles.submit}
                onClick={addWithMultipleWatchlist}
              >
                Submit
              </button>
            </div>
          </div>
        </section>
      )}

      {showFriendsPopUp && (
        <section className={styles["pop-up-backdrop"]}>
          <div className={styles["popup-container"]}>
            <h2>Select a Friend</h2>
            <div className={styles["watchlist-buttons"]}>
              {Array.isArray(myFriends) && myFriends.length > 0 ? (
                myFriends.map((friend) => (
                  <button
                    key={friend}
                    onClick={() => setChosenFriend(friend.friendUserName)}
                    style={{
                      backgroundColor:
                        chosenFriend === friend.friendUserName
                          ? "navy"
                          : "#3A3A42",
                    }}
                  >
                    {friend.friendUserName}
                  </button>
                ))
              ) : (
                <div></div>
              )}
            </div>
            <div className={styles["popup-buttons"]}>
              <button
                onClick={() => {
                  setShowFriendsPopUp(false);
                  enableScroll();
                }}
              >
                Cancel
              </button>
              <button className={styles.submit} onClick={submit}>
                Submit
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default WatchListFunctions;

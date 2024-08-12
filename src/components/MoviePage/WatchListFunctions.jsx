"use client";
import React, { useEffect, useState, useCallback } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import styles from "./WatchListFunction.module.css";
import { PiShareFatFill } from "react-icons/pi";
import CryptoJS from "crypto-js";
import { useApi } from "@/Functions/APIContext";
const key = "dfregfdrfa";

function WatchListFunctions({ mediaId, mediaType }) {
  const [liked, setLiked] = useState(false);
  const [watchlists, setWatchlists] = useState([]);
  const [watchlistCount, setWatchlistCount] = useState(null);
  const [showWatchlistsPopUp, setShowWatchlistsPopUp] = useState(false);
  const [showFriendsPopUp, setShowFriendsPopUp] = useState(false);
  const [myFriends, setMyFriends] = useState([]);
  const [chosenFriend, setChosenFriend] = useState("");

  const [currentPopUpWatchlist, setCurrentPopUpWatchlist] = useState("");
  const { user } = useApi();

  const checkWatchlist = useCallback(async () => {
    try {
      const response = await fetch(`/api/checkWatchlist?mediaId=${mediaId}`);

      const data = await response.json();

      if (response.status === 201) {
        setLiked(true);
        setWatchlistCount(data.count);
      } else if (response.status === 400) {
        setLiked(false);
        setWatchlistCount(data.count);
      }
    } catch (error) {
      console.log(`errorBoy: ${error}`);
    }
  }, [mediaId]);

  useEffect(() => {
    checkWatchlist();
  }, [mediaId, checkWatchlist]);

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
        checkWatchlist();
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

  const disableScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
  };

  const enableScroll = () => {
    const scrollY = document.body.style.top;
    document.body.style.position = "";
    document.body.style.width = "";
    document.body.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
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

    const encryptedValue = CryptoJS.AES.encrypt(messageToSend, key).toString();
    sendMessage(encryptedValue);
  };

  const sendMessage = async (encryptedValue) => {
    try {
      const response = await fetch("/api/sendMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: encryptedValue,
          activeFriend: chosenFriend,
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
      {user && watchlistCount > 0 ? (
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
        user && (
          <div className={styles["heart-section"]}>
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
                  setShowFriendsPopUp(false);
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
                        chosenFriend === friend ? "navy" : "#3A3A42",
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

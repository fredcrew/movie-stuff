"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import styles from "./Messaging.module.css";
import ProfilePicture from "@/components/UserImages/ProfilePicture";
import { BsEmojiSmileFill } from "react-icons/bs";
import { IoArrowBackSharp } from "react-icons/io5";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import MovieCard from "@/components/MovieCard/MovieCard";
import { CiFlag1 } from "react-icons/ci";

import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import ReportUserModal from "./ReportUser";

function Messaging({ myFriends }) {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [UserId, setUserId] = useState("");
  const [isEmojiPickerVisible, setIsEmojiPickerVisible] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
  const [section, setSection] = useState("names");

  const [activeFriend, setActiveFriend] = useState(
    myFriends && Array.isArray(myFriends) && myFriends.length > 0
      ? myFriends[0].friendUserName
      : null
  );

  const [showReportModal, setShowReportModal] = useState(false);

  const handleReport = async (reason) => {
    try {
      const response = await fetch(`/api/reportUser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userName: activeFriend, reason }),
      });

      if (response.status === 201) {
        alert("User has been reported.");
      } else if (response.status === 400) {
        alert("You have already reported this user.");
      } else {
        alert("Error has occured. Please try again later");
      }
    } catch (error) {
      alert("Error has occured. Please try again later");
    }
  };

  useEffect(() => {
    const handleResize = () => {
      const isNowMobile = window.innerWidth < 900;
      setIsMobile(isNowMobile);
      if (isNowMobile && section !== "names") {
        setSection("names");
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [section]);

  const toggleEmojiPicker = () => {
    setIsEmojiPickerVisible(!isEmojiPickerVisible);
  };

  const addEmoji = (emoji) => {
    setInputValue(inputValue + emoji.native);
  };

  const submit = () => {
    if (inputValue !== "") {
      const filmInfoArray = extractFilmInfoArray(inputValue);
      const messageToSend = filmInfoArray
        ? JSON.stringify(filmInfoArray)
        : inputValue;

      sendMessage(messageToSend);
    }
  };

  const extractFilmInfoArray = (message) => {
    const filmInfoMatch = message.match(/(movie|tv):(\d+)/);
    return filmInfoMatch ? [filmInfoMatch[2], filmInfoMatch[1]] : null;
  };

  const fetchFilmDetails = async (type, filmId) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/${type}/${filmId}?api_key=${apiKey}`
      );
      if (response.ok) {
        const filmDetails = await response.json();
        filmDetails.type = type;
        return filmDetails;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  };

  const sendMessage = async (message) => {
    if (!activeFriend) {
      return;
    }
    try {
      const response = await fetch("/api/sendMessage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          activeFriend: activeFriend,
          isFilm: false,
        }),
      });

      if (response.status === 200) {
        getMessages();
        setInputValue("");
      } else {
        console.log("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const getMessages = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/getMessages?activeFriend=${activeFriend}`
      );
      if (response.status === 200) {
        const data = await response.json();

        const processedMessages = await Promise.all(
          data.messages.map(async (message) => {
            let filmDetails = null;

            try {
              const parsedMessage = JSON.parse(message.Message);

              if (Array.isArray(parsedMessage) && parsedMessage.length === 2) {
                const [filmId, type] = parsedMessage;
                filmDetails = await fetchFilmDetails(type, filmId);
              }
            } catch (error) {
              console.error("Error parsing message:", error);
            }
            return {
              ...message,
              FilmDetails: filmDetails,
              Message: message.Message,
            };
          })
        );

        setMessages(processedMessages);
        setUserId(data.UserID);
      } else if (response.status === 404) {
        setMessages(null);
      } else {
        console.log("Failed to fetch messages");
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  }, [activeFriend]);

  useEffect(() => {
    if (activeFriend) {
      getMessages();
    }
  }, [activeFriend, getMessages]);

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      submit();
    }
  };

  const scrollableDivRef = useRef(null);

  const scrollToBottom = () => {
    if (scrollableDivRef.current) {
      scrollableDivRef.current.scrollTop =
        scrollableDivRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target) &&
        !emojiButtonRef.current.contains(event.target)
      ) {
        setIsEmojiPickerVisible(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const longPressDuration = 500; // ms
  let longPressTimer;

  const startLongPress = (userName) => {
    longPressTimer = setTimeout(() => {
      setShowDelete(userName);
    }, longPressDuration);
  };

  const cancelLongPress = () => {
    clearTimeout(longPressTimer);
  };

  const deleteConversation = (userName) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this conversation? This cannot be undone."
    );
    if (confirmed) {
      setShowDelete(null);
      actuallyDeleteConversation(userName);
    }
  };

  const actuallyDeleteConversation = async (userName) => {
    try {
      const response = await fetch(`/api/deleteConversation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName }),
      });

      if (response.status === 200) {
        alert("Conversation deleted.");
        getMessages();
      } else {
        alert("Error occurred.");
      }
    } catch (err) {
      alert("Unexpected error.");
    }
  };

  return (
    <main className={styles["main"]}>
      <div
        className={`${styles["names-section"]} ${
          isMobile && section !== "names" ? styles["hidden"] : ""
        }`}
      >
        <h1 className={styles["messages-title"]}>Messages</h1>
        <div>
          {myFriends.length > 0 &&
            myFriends
              .filter((friend) => friend.isMutualFriend)
              .map((friend) => (
                <div
                  key={friend.friendUserName}
                  className={styles["friend"]}
                  onMouseDown={() => startLongPress(friend.friendUserName)}
                  onMouseUp={cancelLongPress}
                  onMouseLeave={cancelLongPress}
                  onTouchStart={() => startLongPress(friend.friendUserName)}
                  onTouchEnd={cancelLongPress}
                  onClick={() => {
                    setActiveFriend(friend.friendUserName);
                    if (isMobile) {
                      setSection("messages");
                    }
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div className={styles["profile-picture"]}>
                      <ProfilePicture user={friend} fontSize={18} HEIGHT={32} />
                    </div>
                    <h1>{friend.friendUserName}</h1>
                  </div>

                  <CiFlag1
                    className={styles["flag"]}
                    size={24}
                    onClick={() => setShowReportModal(true)}
                  />

                  {showDelete === friend.friendUserName && (
                    <div
                      className={styles["delete-conv-section"]}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button onClick={() => deleteConversation(showDelete)}>
                        Delete Conversation?
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowDelete(null);
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))}
          <p style={{ color: "darkgrey", padding: "10px", fontSize: "13px" }}>
            Become Mutual friends to message
          </p>
        </div>
      </div>
      <div
        className={`${styles["messages-section"]} ${
          isMobile && section !== "messages" ? styles["hidden"] : ""
        }`}
      >
        {isMobile && (
          <button
            className={styles["back-button"]}
            onClick={() => setSection("names")}
          >
            <IoArrowBackSharp
              size={27}
              color="lightblue"
              style={{ position: "relative", right: 3, top: 1 }}
            />
          </button>
        )}
        <section className={styles.texts} ref={scrollableDivRef}>
          {messages && messages.length > 0 ? (
            messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.message} ${
                  message.Sender === UserId
                    ? styles["message-right"]
                    : styles["message-left"]
                }`}
                style={{
                  backgroundColor: message.FilmDetails ? "transparent" : "",
                }}
              >
                <p className={styles.p}>
                  {message.FilmDetails ? "" : message.Message}
                </p>

                {message.FilmDetails && (
                  <MovieCard
                    key={message.FilmDetails.id}
                    title={
                      message.FilmDetails.title || message.FilmDetails.name
                    }
                    posterPath={message.FilmDetails.poster_path}
                    id={message.FilmDetails.id}
                    voteAverage={message.FilmDetails.vote_average}
                    voteCount={message.FilmDetails.vote_count}
                    mediaType={message.FilmDetails.type}
                  />
                )}
              </div>
            ))
          ) : (
            <div className={styles["no-messages"]}>
              Send a message to start a new conversation
            </div>
          )}
        </section>
        <div className={styles["bottom-bar"]}>
          <input
            type="text"
            placeholder="Message"
            className={styles["message-input"]}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyUp={handleEnter}
            onClick={() => setIsEmojiPickerVisible(false)}
          />
          <button
            type="button"
            className={styles["emoji-button"]}
            onClick={toggleEmojiPicker}
            ref={emojiButtonRef}
          >
            <BsEmojiSmileFill size={27} />
          </button>
          {isEmojiPickerVisible && (
            <div className={styles.emojiPicker} ref={emojiPickerRef}>
              <Picker data={data} onEmojiSelect={addEmoji} />
            </div>
          )}
        </div>
      </div>

      <ReportUserModal
        visible={showReportModal}
        onClose={() => setShowReportModal(false)}
        onReport={handleReport}
      />
    </main>
  );
}

export default Messaging;

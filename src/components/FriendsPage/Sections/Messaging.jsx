import React, { useEffect, useState, useRef, useCallback } from "react";
import styles from "./Messaging.module.css";
import CryptoJS from "crypto-js";
import MovieCard from "@/components/MovieCard/MovieCard";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const key = "dfregfdrfa";

function Messaging({ activeFriend }) {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [UserId, setUserId] = useState("");

  const submit = () => {
    if (inputValue !== "") {
      const filmInfoArray = extractFilmInfoArray(inputValue);
      const messageToSend = filmInfoArray
        ? JSON.stringify(filmInfoArray)
        : inputValue;
      const encryptedValue = CryptoJS.AES.encrypt(
        messageToSend,
        key
      ).toString();
      sendMessage(encryptedValue);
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
        console.log("Failed to fetch film details");
        return null;
      }
    } catch (error) {
      console.error("Error fetching film details:", error);
      return null;
    }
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
          activeFriend: activeFriend,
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
        const decryptedMessages = await Promise.all(
          data.messages.map(async (message) => {
            const decryptedMessage = CryptoJS.AES.decrypt(
              message.Message,
              key
            ).toString(CryptoJS.enc.Utf8);
            let filmDetails = null;
            let messageContent = decryptedMessage;

            try {
              const parsedMessage = JSON.parse(decryptedMessage);
              if (Array.isArray(parsedMessage) && parsedMessage.length === 2) {
                const [filmId, type] = parsedMessage;
                filmDetails = await fetchFilmDetails(type, filmId);
              }
            } catch (error) {
              console.error("Error parsing message:", error);
            }

            return {
              Sender: message.Sender,
              Message: messageContent,
              FilmDetails: filmDetails,
            };
          })
        );
        setMessages(decryptedMessages);
        setUserId(data.UserID);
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

  return (
    <aside className={styles.aside}>
      <section className={styles.texts} ref={scrollableDivRef}>
        {messages.map((message, index) => (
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
                title={message.FilmDetails.title}
                posterPath={message.FilmDetails.poster_path}
                id={message.FilmDetails.id}
                overview={message.FilmDetails.overview}
                voteAverage={message.FilmDetails.vote_average}
                voteCount={message.FilmDetail.vote_count}
                imgURL={"https://image.tmdb.org/t/p/w500"}
                mediaType={message.filmDetails.type}
              />
            )}
          </div>
        ))}
      </section>
      <div className={styles["text-section"]}>
        <input
          type="text"
          placeholder="Message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyUp={handleEnter}
        />
        <button onClick={submit}>Send</button>
      </div>
    </aside>
  );
}

export default Messaging;

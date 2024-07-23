import React, { useEffect, useState, useRef } from "react";
import styles from "./Messaging.module.css";
import CryptoJS from "crypto-js";
const key = "dfregfdrfa";

function Messaging({ activeFriend }) {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [UserId, setUserId] = useState("");

  const submit = () => {
    if (inputValue !== "") {
      const encryptedValue = CryptoJS.AES.encrypt(inputValue, key).toString();
      sendMessage(encryptedValue);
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

  const getMessages = async () => {
    try {
      const response = await fetch(
        `/api/getMessages?activeFriend=${activeFriend}`
      );

      if (response.status === 200) {
        const data = await response.json();
        const decryptedMessages = data.messages.map((message) => {
          return {
            Sender: message.Sender,
            Message: CryptoJS.AES.decrypt(message.Message, key).toString(
              CryptoJS.enc.Utf8
            ),
          };
        });
        setMessages(decryptedMessages);
        setUserId(data.UserID);
      } else {
        console.log("Failed to fetch messages");
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  useEffect(() => {
    if (activeFriend) {
      getMessages();
    }
  }, [activeFriend]);

  const handleEnter = (e) => {
    console.log(e.key);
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
          >
            <p className={styles.p}>{message.Message}</p>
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

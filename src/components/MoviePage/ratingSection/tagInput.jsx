import React, { useState } from "react";
import styles from "./tagInput.module.css";

export default function TagInput({
  tags,
  setReview,
  onRemove,
  tagSuggestions,
}) {
  const [input, setInputValue] = useState("");
  const [ghostText, setGhostText] = useState("");

  const updateGhost = (val) => {
    if (tagSuggestions) {
      const match = tagSuggestions.find((s) =>
        s.toLowerCase().startsWith(val.toLowerCase())
      );
      setGhostText(match && val ? match : "");
    }
  };

  const handleTagInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    updateGhost(val);
  };

  const handleKeyDownTagInput = (e) => {
    if (e.key === "Tab" && ghostText) {
      e.preventDefault();
      setInputValue(ghostText);
      setGhostText("");
    }
  };

  const handleTagInputSubmit = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();

      if (ghostText) {
        setInputValue(ghostText);
        setGhostText("");
      }
    }

    if (e.key === "Enter") {
      e.preventDefault();
      let value = e.target.value.trim().toLowerCase();

      if (value === "") return;
      if (tags && tags.includes(value)) return;

      setReview((prevReview) => ({
        ...prevReview,
        tags: [value, ...prevReview.tags],
      }));
      setInputValue("");
      setGhostText("");
    }
  };

  const sharedStyles = {
    fontSize: "12px",
    fontFamily: "inherit",
    padding: "8px",
    border: "none",
    border: "1px solid lightblue",
    boxSizing: "border-box",
    lineHeight: "1.4",
    height: "25px",
  };

  return (
    <div className={styles["tag-section"]}>
      <h1>Tags</h1>

      <div style={{ position: "relative", width: "250px" }}>
        <input
          value={ghostText}
          className={styles.input}
          disabled
          style={{
            ...sharedStyles,
            position: "absolute",
            top: 0,
            left: 0,
            borderRadius: "5px",
            color: "#ccc",
            backgroundColor: "transparent",
            borderColor: "transparent",
            zIndex: 1,
          }}
        />
        <input
          value={input}
          onChange={handleTagInputChange}
          style={{
            ...sharedStyles,
            position: "relative",
            backgroundColor: "transparent",
            borderRadius: "5px",
            zIndex: 2,
            color: "white",
          }}
          onKeyDown={(e) => {
            handleKeyDownTagInput(e), handleTagInputSubmit(e);
          }}
          className={styles.input}
          placeholder="Start tagging..."
        />
      </div>
      <div className={styles["tags"]}>
        {tags &&
          tags.length > 0 &&
          tags.map((t, i) => (
            <button key={i} onClick={() => onRemove(t)}>
              {t}
            </button>
          ))}
      </div>
    </div>
  );
}

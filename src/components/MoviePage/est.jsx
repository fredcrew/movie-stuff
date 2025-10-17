import React, { useState } from "react";

const GhostAutocompleteInput = () => {
  const suggestions = ["hello", "help", "hero", "height"];
  const [inputValue, setInputValue] = useState("");
  const [ghostText, setGhostText] = useState("");

  const sharedStyles = {
    fontSize: "16px",
    fontFamily: "inherit",
    padding: "8px",
    border: "1px solid #ccc",
    width: "100%",
    boxSizing: "border-box",
    lineHeight: "1.4",
    height: "40px",
  };

  const updateGhost = (val) => {
    const match = suggestions.find((s) =>
      s.toLowerCase().startsWith(val.toLowerCase())
    );
    setGhostText(match && val ? match : "");
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    updateGhost(val);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab" && ghostText) {
      e.preventDefault();
      setInputValue(ghostText);
      setGhostText("");
    }
  };

  return (
    <div style={{ position: "relative", width: "250px" }}>
      {/* Ghost Text (disabled input behind) */}
      <input
        type="text"
        value={ghostText}
        disabled
        style={{
          ...sharedStyles,
          position: "absolute",
          top: 0,
          left: 0,
          color: "#ccc",
          backgroundColor: "transparent",
          borderColor: "transparent",
          zIndex: 1,
        }}
      />
      {/* User Input */}
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        style={{
          ...sharedStyles,
          position: "relative",
          backgroundColor: "transparent",
          zIndex: 2,
        }}
        placeholder="Start typing..."
        autoComplete="off"
      />
    </div>
  );
};

export default GhostAutocompleteInput;

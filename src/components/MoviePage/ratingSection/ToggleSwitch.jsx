import React from "react";
import styles from "./ToggleSwitch.module.css";

function ToggleSwitch({ toggled, onToggle }) {
  return (
    <div style={{ width: "50%" }}>
      <button
        className={`${styles["toggle-button"]} ${
          toggled ? styles.toggled : ""
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(!toggled);
        }}
      >
        <div className={styles["thumb"]}></div>
      </button>
    </div>
  );
}

export default ToggleSwitch;

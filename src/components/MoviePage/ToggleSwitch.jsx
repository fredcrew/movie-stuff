import React from "react";
import styles from "./ToggleSwitch.module.css";

function ToggleSwitch({ toggled, onToggle }) {
  return (
    <div>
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

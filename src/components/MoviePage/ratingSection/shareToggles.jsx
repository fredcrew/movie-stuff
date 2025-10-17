import React from "react";
import styles from "./index.module.css";
import ToggleSwitch from "./ToggleSwitch";

export default function ShareToggles({
  friends,
  onFriends,
  publicShare,
  onPublic,
}) {
  return (
    <div className={styles["share-section"]}>
      <div>
        <h1>Share With Friends</h1>
        <ToggleSwitch toggled={friends} onToggle={onFriends} />
      </div>
      <div>
        <h1>Share Publicly</h1>
        <ToggleSwitch toggled={publicShare} onToggle={onPublic} />
      </div>
    </div>
  );
}

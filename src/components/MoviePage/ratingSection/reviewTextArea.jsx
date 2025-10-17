import React from "react";
import styles from "./reviewTextArea.module.css";

export default function ReviewTextarea({ text, onChange }) {
  return (
    <>
      <textarea
        rows={8}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        className={styles.textarea}
      />
    </>
  );
}

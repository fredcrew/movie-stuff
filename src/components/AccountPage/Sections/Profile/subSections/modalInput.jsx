import React, { useState, useEffect } from "react";
import styles from "./modalInput.module.css";

function ModalInput({
  isOpen,
  onClose,
  onConfirm,
  setCombineValue,
  combineValue,
}) {
  useEffect(() => {
    if (isOpen) setCombineValue("");
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (combineValue.trim()) {
      onConfirm(combineValue.trim());
    }
  };

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.modal}>
        <h2 className={styles["title"]}>Enter a name for the combined tag</h2>
        <input
          type="text"
          placeholder="Enter new tag name"
          value={combineValue}
          onChange={(e) => setCombineValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
          autoFocus
        />
        <div className={styles.buttons}>
          <button onClick={onClose} className={styles.cancel}>
            Cancel
          </button>
          <button onClick={handleConfirm} className={styles.confirm}>
            Confirm
          </button>
        </div>
      </div>
    </>
  );
}

export default ModalInput;

import React, { useState } from "react";
import styles from "./reportUser.module.css";

const reasons = [
  "Spam",
  "Harassment",
  "Inappropriate Content",
  "Fake Account",
  "Other",
];

export default function ReportUserModal({ visible, onClose, onReport }) {
  const [selectedReason, setSelectedReason] = useState(null);
  const [customReason, setCustomReason] = useState("");

  const handleSubmit = () => {
    if (!selectedReason) return;
    if (selectedReason === "Other" && !customReason.trim()) return;

    const finalReason =
      selectedReason === "Other" ? customReason.trim() : selectedReason;

    onReport(finalReason);
    onClose();
    setSelectedReason(null);
    setCustomReason("");
  };

  if (!visible) {
    return null;
  }

  return (
    <div className={styles["modal-overlay"]} onClick={onClose}>
      <div
        className={styles["modal-container"]}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={styles["modal-title"]}>Report User</h2>

        {reasons.map((reason) => (
          <div
            key={reason}
            className={styles["reason-option"]}
            onClick={() => setSelectedReason(reason)}
          >
            <div
              className={`${styles["checkbox"]} ${
                selectedReason === reason ? styles["checked"] : ""
              }`}
            />
            <span>{reason}</span>
          </div>
        ))}

        {selectedReason === "Other" && (
          <textarea
            value={customReason}
            onChange={(e) => setCustomReason(e.target.value)}
            placeholder="Enter your reason..."
            className={styles["custom-reason-input"]}
          />
        )}

        <button
          onClick={handleSubmit}
          className={styles["submit-button"]}
          disabled={
            !selectedReason ||
            (selectedReason === "Other" && !customReason.trim())
          }
        >
          Submit Report
        </button>
        <button onClick={onClose} className={styles["cancel-button"]}>
          Cancel
        </button>
      </div>
    </div>
  );
}

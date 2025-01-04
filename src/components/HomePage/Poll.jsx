"use client";

import React, { useState, useEffect } from "react";
import { getActivePoll } from "./polls";
import styles from "./poll.module.css";

const WeeklyPoll = () => {
  const [poll, setPoll] = useState(null);
  const [totalVotes, setTotalVotes] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    async function fetchPoll() {
      const activePoll = await getActivePoll();
      setPoll(activePoll);
    }
    fetchPoll();
  }, []);

  const handleVote = async (index) => {
    const response = await fetch(`/api/votePoll?index=${index}`);

    if (response.status === 200) {
      const data = await response.json();
      const sum = data.poll.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        0
      );

      setTotalVotes(sum);
      setResults(data.poll);
    }
  };

  if (!poll) return;

  return (
    <div className={styles["poll-parent"]}>
      <h2>Movie Stuff Weekly Poll</h2>
      <h1 className={styles["poll-question"]}>{poll.question}</h1>
      <div className={styles["poll-answers"]}>
        {poll.options.map((option, index) => (
          <div key={index} className={styles["poll-answer"]}>
            <button onClick={() => handleVote(index)} disabled={results}>
              {option.text}
            </button>
            {results && (
              <div
                className={styles["result-bar"]}
                style={{ width: (results[index] / totalVotes) * 100 + "%" }}
              >
                {((results[index] / totalVotes) * 100).toFixed(0)}%
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyPoll;

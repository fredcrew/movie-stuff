"use client";
import React, { useState } from "react";
import { CiSquarePlus } from "react-icons/ci";
import { TiTick } from "react-icons/ti";
import styles from "./search.module.css";
import ProfilePicture from "@/components/UserImages/ProfilePicture";

function Search() {
  const [results, setResults] = useState([]);
  const [searchBarValue, setSearchBarValue] = useState("");
  const [successfulAdd, setSuccessfulAdd] = useState([]);

  const handleAddFriend = async (username, user) => {
    try {
      const response = await fetch(
        `/api/addFriendName?friendName=${username}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        setSuccessfulAdd((prevState) => [...prevState, username]);
      } else if (response.status === 402) {
        alert("Error Occured");
      }
    } catch (error) {
      console.error("Error stringifying dropdownData:", error);
    }
  };

  const handleSubmit = (event) => {
    if (event.keyCode === 13) {
      getFriendName(event.target.value);
    }
  };

  const handleChange = (event) => {
    getFriendName(event.target.value);
  };

  const getFriendName = async (searchValue) => {
    setSearchBarValue(searchValue);

    try {
      const response = await fetch(
        `/api/getFriendName?searchValue=${searchValue}`
      );

      const data = await response.json();

      if (response.status === 200) {
        setResults(data.users);
      } else {
        setResults([]);
      }
    } catch (error) {
      setResults([]);
    }
  };

  return (
    <div className={styles["searchSection"]}>
      <input
        type="text"
        placeholder="Search"
        className={styles.searchBar}
        onKeyUp={handleSubmit}
        onChange={handleChange}
        value={searchBarValue}
      />

      <div className={styles["dropdown"]}>
        {searchBarValue.length > 0 && results.length > 0 ? (
          results.map((user) => (
            <div className={styles["dropdown-user"]} key={user.UserName}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <ProfilePicture user={user} fontSize={20} HEIGHT={40} />
                <div className={styles["user-names"]}>
                  <h1>{user.UserName}</h1>
                  <h2>{user.firstName + " " + user.lastName}</h2>
                </div>
              </div>
              {successfulAdd && successfulAdd.includes(user.UserName) ? (
                <TiTick className={styles["plus-icon"]} />
              ) : (
                <CiSquarePlus
                  className={styles["plus-icon"]}
                  onClick={() => handleAddFriend(user.UserName, user)}
                />
              )}
            </div>
          ))
        ) : (
          <>
            <h1 className={styles["search-username-title"]}>
              Search by Username.
            </h1>
            <h1 className={styles["search-username-title"]}>
              Head to your account to accept requests
            </h1>
          </>
        )}
      </div>
    </div>
  );
}

export default Search;

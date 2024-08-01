"use client";
import React, { useEffect, useState, useCallback } from "react";
import styles from "./MyProfileSection.module.css";
import { FaPlus } from "react-icons/fa6";
import { useApi } from "@/Functions/APIContext";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const imageURL = "https://image.tmdb.org/t/p/w500";
import Profile from "../../FriendsPage/Sections/Profile";
import Link from "next/link";
import Image from "next/image";

function ProfileSection() {
  const [watchLists, setWatchLists] = useState(null);
  const [fetchedData, setFetchedData] = useState([]);
  const [showCreateWatchList, setShowCreateWatchList] = useState(false);
  const [watchListName, setWatchListName] = useState("");
  const [currentWatchlist, setCurrentWatchlist] = useState(0);
  const [deletePrompt, setDeletePrompt] = useState("Delete Watchlist");

  const { user } = useApi();

  const getWatchLists = async () => {
    try {
      const response = await fetch("/api/getWatchLists");

      const data = await response.json();
      setWatchLists(data.WatchLists);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getWatchLists();
  }, []);

  const fetchMediaDetails = useCallback(async (media) => {
    const url = `https://api.themoviedb.org/3/${media.type}/${media.mediaID}?api_key=${apiKey}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching media details:", error);
      return null;
    }
  }, []);

  const showCurrentWatchlist = useCallback(
    async (index) => {
      setCurrentWatchlist(index);
      if (Array.isArray(watchLists) && watchLists.length > 0) {
        const current = watchLists[index].media;

        try {
          const fetchedDetails = await Promise.all(
            current.map((media) => fetchMediaDetails(media))
          );
          const validDetails = fetchedDetails.filter(
            (detail) => detail !== null
          );
          setFetchedData(validDetails);
        } catch (error) {
          console.error("Error fetching media details:", error);
        }
      }
    },
    [watchLists, fetchMediaDetails, setCurrentWatchlist, setFetchedData]
  );

  useEffect(() => {
    if (watchLists) {
      showCurrentWatchlist(0);
    }
  }, [watchLists, showCurrentWatchlist]);

  const creatWatchlistMenu = (member) => {
    setShowCreateWatchList(true);
    disableScroll();
  };

  const exitWatchListMenu = () => {
    setShowCreateWatchList(false);
    enableScroll();
  };

  const disableScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
  };

  const enableScroll = () => {
    const scrollY = document.body.style.top;
    document.body.style.position = "";
    document.body.style.width = "";
    document.body.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
  };

  const createWatchList = async () => {
    if (watchListName === "") {
      return;
    }
    exitWatchListMenu();
    try {
      const response = await fetch(
        `/api/createWatchList?watchlistName=${watchListName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        const newWatchlist = {
          WatchListName: watchListName,
          media: [],
        };
        setWatchListName("");
        setWatchLists((prevWatchLists) => [...prevWatchLists, newWatchlist]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClick = () => {
    if (deletePrompt === "Delete Watchlist") {
      setDeletePrompt("Are You Sure?");
    } else {
      deleteWatchlist();
    }
  };

  const deleteWatchlist = async () => {
    try {
      const response = await fetch(
        `/api/deleteWatchlist?watchlist=${currentWatchlist}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        setDeletePrompt("Delete Watchlist");
        getWatchLists();
      } else {
        console.log(response.status);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <main className={styles["my-profile-section"]}>
        {user ? (
          <div className={styles["my-profile"]}>
            <Profile currentFriend={user.userName} />
          </div>
        ) : (
          <></>
        )}

        <section className={styles.watchlist}>
          <nav className={styles.nav}>
            {Array.isArray(watchLists) && watchLists.length > 0 ? (
              watchLists.map((watchlist, index) => (
                <button
                  key={index}
                  className={styles.button}
                  onClick={() => showCurrentWatchlist(index)}
                  style={{
                    backgroundColor:
                      currentWatchlist === index ? "#5A9BD4" : "transparent",
                  }}
                >
                  {watchlist.WatchListName}
                </button>
              ))
            ) : (
              <h1
                style={{
                  position: "relative",
                  padding: "20px",
                  color: "white",
                }}
              >
                No WatchLists Found
              </h1>
            )}

            <button
              className={`${styles.buttonMain} ${styles["add-watchlist"]}`}
              onClick={creatWatchlistMenu}
            >
              Add Watchlist{" "}
              <span>
                <FaPlus className={styles["add-sign"]} />
              </span>
            </button>
          </nav>

          <div className={styles["watchlist-films"]}>
            {Array.isArray(fetchedData) && fetchedData.length > 0 ? (
              fetchedData.map((film) => (
                <Link className={styles.film} href="/MoviePage" key={film.id}>
                  <Image
                    src={imageURL + film.poster_path}
                    width={100}
                    height={100}
                    alt="moviestuff"
                  />
                  <h1>{film.title ? film.title : film.name}</h1>
                  <div className={styles["scores"]}>
                    <p>{Math.round(film.vote_average * 10)}%</p>
                  </div>
                </Link>
              ))
            ) : (
              <div></div>
            )}
          </div>

          {Array.isArray(watchLists) && watchLists.length > 0 ? (
            <button className={styles["delete-button"]} onClick={handleClick}>
              {deletePrompt}
            </button>
          ) : (
            <div></div>
          )}
        </section>

        {showCreateWatchList && (
          <section className={styles["add-watchlist-section"]}>
            <div className={styles["add-watchlist-content"]}>
              <h2>Let&#39;s Create your WatchList</h2>
              <input
                type="text"
                placeholder="WatchList Name"
                onChange={(e) => setWatchListName(e.target.value)}
              />
              <div className={styles["button-group"]}>
                <button onClick={exitWatchListMenu}>Cancel</button>
                <button
                  className={styles["create-button"]}
                  onClick={() => createWatchList()}
                >
                  Create
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default ProfileSection;

"use client";
import React, { useEffect, useState } from "react";
import styles from "./AccountSection.module.css";
import { useApi } from "@/Functions/APIContext";

function MyAccountSection() {
  const [myFriends, setMyFriends] = useState([]);
  const [requestedList, setRequestedList] = useState([]);
  const [removedFriend, setRemovedFriend] = useState("Remove");
  const [followers, setFollowers] = useState([]);
  const [blockedTitle, setBlockedTitle] = useState("Block");

  const { user } = useApi();

  const getfriendRequestList = async () => {
    try {
      const response = await fetch("/api/getFriendRequestList", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.status === 200) {
        setRequestedList(data.friends);
        setFollowers(data.myFollowers);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getfriendRequestList();
  }, []);

  const acceptRequest = async (friendUserName) => {
    try {
      const response = await fetch("/api/acceptRequest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ friendUserName }),
      });

      if (response.status === 200) {
        getfriendRequestList();
      }
    } catch (error) {
      console.log(`ERROR: ${error}`);
    }
  };

  useEffect(() => {
    const getMyFriends = async () => {
      try {
        const response = await fetch("/api/getMyFriends", {
          headers: {
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (response.status === 200) {
          setMyFriends(data.MyFriends);
        }
      } catch (error) {
        console.log(error);
      }
    };

    getMyFriends();
  }, []);

  const removeFriend = async (friendUserName) => {
    try {
      const response = await fetch(
        `/api/removeFriend?friendUserName=${friendUserName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        setRemovedFriend("Removed");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const blockFriend = async (friendUserName) => {
    try {
      const response = await fetch(
        `/api/blockFriend?friendUserName=${friendUserName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 200) {
        setBlockedTitle("Blocked");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <main className={styles["my-account-section"]}>
        <nav className={styles["manage-friends-section"]}>
          <h1 className={styles["manage-friends-title"]}>Manage Friends</h1>
          <section className={styles["friend-requests-section"]}>
            <h1 className={styles["title"]}>Friend Requests</h1>
            {Array.isArray(requestedList) && requestedList.length > 0 ? (
              requestedList.map((friend) => (
                <div className={styles["friend-details"]} key={friend.userName}>
                  <h2>{friend.userName}</h2>
                  <div className={styles["button-group"]}>
                    <button onClick={() => acceptRequest(friend.userName)}>
                      Accept
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles["no-title"]}>No new requests</div>
            )}
          </section>

          <section className={styles["my-friends-section"]}>
            <h1 className={styles["title"]}>My Friends</h1>
            {Array.isArray(myFriends) && myFriends.length > 0 ? (
              myFriends.map((friend) => (
                <div
                  className={styles["friend-details"]}
                  key={friend.friendUserName}
                >
                  <h2>{friend.friendUserName}</h2>
                  <h3>{friend.AcceptedRequest ? "" : "(Requested)"}</h3>
                  <div className={styles["button-group"]}>
                    <button onClick={() => removeFriend(friend.friendUserName)}>
                      {removedFriend}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles["no-title"]}>
                No Friends, go to the Friends tab to add Friends
              </div>
            )}
          </section>

          <section className={styles["my-friends-section"]}>
            <h1 className={styles["title"]}>Friends With Me</h1>
            {Array.isArray(followers) && followers.length > 0 ? (
              followers.map((friend) => (
                <div className={styles["friend-details"]} key={friend}>
                  <h2>{friend}</h2>
                  <div className={styles["button-group"]}>
                    <button onClick={() => blockFriend(friend)}>
                      {blockedTitle}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles["no-title"]}>No Followers</div>
            )}
          </section>

          <h1 className={styles["my-details-title"]}>My Details</h1>

          {user ? (
            <div className={styles["my-details-section"]}>
              <div>
                <h1>Email:</h1>
                <p>{user.email}</p>
              </div>
              <div>
                <h1>UserName:</h1>
                <p>{user.userName}</p>
              </div>
              <div>
                <h1>Age:</h1>
                <p>{user.age}</p>
              </div>
            </div>
          ) : (
            <div></div>
          )}
        </nav>
      </main>
    </>
  );
}

export default MyAccountSection;

// "use client";

// import React, { useEffect, useState } from "react";
// import "./page.css";
// import Header from "../../components/Header/Header";
// import AccountPageMain from "@/components/AccountPage/AccountPageMain";
// import Footer from "../../components/Footer/Footer";
// import ClipLoader from "react-spinners/ClipLoader";

// function AccountPage() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const response = await fetch("/api/getUserData");

//         if (response.status === 201) {
//           const data = await response.json();
//           setUser(data);
//           setLoading(false);
//         } else {
//           setLoading(false);
//           setUser(null);
//         }
//       } catch (error) {
//         setUser(null);
//         setLoading(false);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUserData();
//   }, []);

//   if (loading) {
//     return (
//       <div
//         style={{
//           width: "100vw",
//           height: "100vh",
//           position: "absolute",
//           top: 0,
//           left: 0,
//           backgroundColor: "#1C1C1C",
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           color: "darkgrey",
//         }}
//       >
//         <ClipLoader size={50} color="#3498db" />
//       </div>
//     );
//   }

//   return (
//     <div id="accountpage">
//       <Header />
//       <AccountPageMain user={user} />
//       <Footer />
//     </div>
//   );
// }

// export default AccountPage;

"use client";

import React, { useEffect, useState } from "react";
import "./page.css";
import Header from "../../components/Header/Header";
import AccountPageMain from "@/components/AccountPage/AccountPageMain";
import Footer from "../../components/Footer/Footer";
import ClipLoader from "react-spinners/ClipLoader";

function AccountPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");

        if (response.status === 200) {
          const data = await response.json();
          setUser(data);
        } else if (response.status === 401) {
          setUser(null);
          alert("You need to log in again.");
        } else {
          setUser(null);
          alert("An error occurred. Please try again.");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUser(null);
        alert("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <>
      {loading ? (
        <div
          style={{
            width: "100vw",
            height: "100vh",
            position: "absolute",
            top: 0,
            left: 0,
            backgroundColor: "#1C1C1C",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "darkgrey",
          }}
        >
          <ClipLoader size={50} color="#3498db" />
        </div>
      ) : (
        <div id="accountpage">
          <Header />
          <AccountPageMain user={user} />
          <Footer />
        </div>
      )}
    </>
  );
}

export default AccountPage;

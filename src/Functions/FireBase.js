"use client";

import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyAv5I_3SbO8NTp2Ekm8o_WhoyjpEXX9FHI",
  authDomain: "movie-stuff-fc00d.firebaseapp.com",
  projectId: "movie-stuff-fc00d",
  storageBucket: "movie-stuff-fc00d.appspot.com",
  messagingSenderId: "95323306362",
  appId: "1:95323306362:web:9f2c9a2af5996329b1fec3",
  measurementId: "G-EHRXHDB1W4",
};

const app = initializeApp(firebaseConfig);

// const analytics = getAnalytics(app);
const storage = getStorage(app);

export { app, storage };

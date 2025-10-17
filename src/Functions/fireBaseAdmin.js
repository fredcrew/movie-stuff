import admin from "firebase-admin";
import serviceAccount from "./firebase-service-account.json"; // adjust path

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: "movie-stuff-fc00d.appspot.com", // add this
  });
}

const storage = admin.storage();

export { admin, storage };

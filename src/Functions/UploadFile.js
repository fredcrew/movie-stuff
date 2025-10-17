"use client";

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./FireBase";

const uploadFiles = async (images, UserName) => {
  try {
    let updateFields = {};

    if (images && images.ProfilePicture !== null) {
      try {
        const file = images.ProfilePicture;
        if (file !== "" && file.name) {
          const storageRefPP = ref(storage, `${file.name}`);
          const snapshotPP = await uploadBytes(storageRefPP, file);
          const downloadURLPP = await getDownloadURL(snapshotPP.ref);

          updateFields.ProfilePicture = downloadURLPP;
        } else {
          updateFields.ProfilePicture = "";
        }
      } catch (error) {
        console.log(error);
      }
    }

    // if (images && images.Banner !== null) {
    //   try {
    //     const file = images.Banner;
    //     if (file !== "" && file.name) {
    //       const storageRefB = ref(storage, `${file.name}`);
    //       const snapshotB = await uploadBytes(storageRefB, file);
    //       const downloadURLB = await getDownloadURL(snapshotB.ref);
    //       updateFields.Banner = downloadURLB;
    //     } else {
    //       updateFields.Banner = "";
    //     }
    //   } catch (error) {
    //     console.log(error);
    //   }
    // }

    const response = await fetch(`/api/manageUserImages?UserName=${UserName}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateFields),
    });

    if (response.status === 200) {
      return { Message: "worked" };
    } else if (response.status === 400) {
      return { Message: "worked" };
    } else {
      return { Message: "failed" };
    }
  } catch (error) {
    return { Message: "error" };
  }
};

export { uploadFiles };

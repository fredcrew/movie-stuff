import { storage } from "./fireBaseAdmin";

async function getProfilePictureUrl(userName, profilePicture) {
  if (!profilePicture) return null;

  try {
    const bucket = storage.bucket();
    const filePath = `userImages/${userName.slice(0, 15)}/${profilePicture}`;
    const file = bucket.file(filePath);

    const [url] = await file.getSignedUrl({
      version: "v4",
      action: "read",
      expires: Date.now() + 15 * 60 * 1000, // 15 min
    });

    return url;
  } catch (err) {
    return null;
  }
}

export default getProfilePictureUrl;

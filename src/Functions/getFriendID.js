import encryptDeterministic from "./EncryptDeterministic";
const key = process.enc.ENCRYPTION_KEY;
import userModel from "../models/userModel";

async function getFriendID(friendUserName) {
  const encryptedFriendUserName = encryptDeterministic(friendUserName, key);
  const friendModel = await userModel.findOne({
    UserNameCheck: encryptedFriendUserName,
  });

  if (friendModel) {
    const friendID = friendModel.id;
    return friendID;
  } else {
    return "Unsuccesful";
  }
}

export default getFriendID;

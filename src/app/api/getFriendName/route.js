import connectDb from "../../../lib/dbConnect";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
const key = "dfregfdrfa";

export async function GET(req) {
  if (req.method !== "GET") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }
  try {
    await connectDb();

    const url = new URL(req.url);
    const searchValue = url.searchParams.get("searchValue");

    const encryptedFriendUserName = encryptDeterministic(searchValue, key);

    console.log(encryptedFriendUserName);

    const existingFriend = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });

    if (!existingFriend) {
      return NextResponse.json({ error: `No User found` }, { status: 401 });
    } else {
      return NextResponse.json({ message: `User Correct` }, { status: 201 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

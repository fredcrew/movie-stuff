// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";
// import connectDb from "@/lib/dbConnect";
// import userModel from "@/models/userModel";
// import { storage } from "@/Functions/fireBaseAdmin";
// import encryptDeterministic from "@/Functions/EncryptDeterministic";

// const secret = process.env.JWT_SECRET;
// const key = process.env.JWT_SECRET;

// export async function POST(req) {
//   try {
//     const body = await req.json();

//     const { fileName } = body;

//     await connectDb();

//     let JWT = req.cookies.get("token");

//     let UserID;

//     if (!JWT) {
//       let { UserName } = body;

//       const encryptedUserName = encryptDeterministic(UserName, key);
//       const user = await userModel.findOne({
//         UserNameCheck: encryptedUserName,
//       });
//       if (!user) {
//         return res.status(404).json({ error: "No user found" });
//       }

//       UserID = user.id;
//     } else {
//       try {
//         const decodedToken = jwt.verify(JWT.value, secret);
//         UserID = decodedToken.id;
//       } catch (err) {
//         return res.status(401).json({ error: "Invalid token" });
//       }
//     }

//     if (!fileName) {
//       return NextResponse.json({ error: "Missing params" }, { status: 400 });
//     }

//     const user = await userModel.findById(UserID);
//     if (!user) {
//       return NextResponse.json({ error: "No user found" }, { status: 404 });
//     }

//     const bucket = storage.bucket();

//     if (user.ProfilePicture) {
//       const oldFile = bucket.file(
//         `userImages/${user.UserName.slice(0, 15)}/${user.ProfilePicture}`
//       );
//       const [exists] = await oldFile.exists();
//       if (exists) await oldFile.delete();
//     }

//     const uniqueFileName = `${Date.now()}-${fileName}`;
//     const filePath = `userImages/${user.UserName.slice(
//       0,
//       15
//     )}/${uniqueFileName}`;
//     const file = bucket.file(filePath);

//     const [url] = await file.getSignedUrl({
//       version: "v4",
//       action: "write",
//       expires: Date.now() + 15 * 60 * 1000, // 15 min expiry
//       contentType: "image/jpeg",
//     });

//     return NextResponse.json({ uploadUrl: url, storagePath: uniqueFileName });
//   } catch (err) {
//     console.error("Error generating upload URL:", err);
//     return NextResponse.json(
//       { error: "Failed to create signed URL" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDb from "@/lib/dbConnect";
import userModel from "@/models/userModel";
import { storage } from "@/Functions/fireBaseAdmin";
import encryptDeterministic from "@/Functions/EncryptDeterministic";

const secret = process.env.JWT_SECRET;
const key = process.env.ENCRYPTION_KEY;

export async function POST(req) {
  try {
    const body = await req.json();
    const { fileName, UserName } = body;

    await connectDb();

    const JWT = req.cookies.get("token");
    let UserID;

    if (!JWT) {
      if (!UserName) {
        return NextResponse.json(
          { error: "UserName is required when no token is provided" },
          { status: 400 }
        );
      }

      const encryptedUserName = encryptDeterministic(UserName, key);
      const user = await userModel.findOne({
        UserNameCheck: encryptedUserName,
      });

      if (!user) {
        return NextResponse.json({ error: "No user found" }, { status: 404 });
      }

      UserID = user.id;
    } else {
      try {
        const decodedToken = jwt.verify(JWT.value, secret);
        UserID = decodedToken.id;
      } catch (err) {
        return NextResponse.json({ error: "Invalid token" }, { status: 401 });
      }
    }

    if (!fileName) {
      return NextResponse.json({ error: "Missing params" }, { status: 400 });
    }

    const user = await userModel.findById(UserID);
    if (!user) {
      return NextResponse.json({ error: "No user found" }, { status: 404 });
    }

    const bucket = storage.bucket();

    // delete old profile picture if exists

    if (user.ProfilePicture) {
      const oldFile = bucket.file(
        `userImages/${user.UserName.slice(0, 15)}/${user.ProfilePicture}`
      );
      const [exists] = await oldFile.exists();
      if (exists) await oldFile.delete();
    }

    // create signed URL for new upload

    const sanitizedFileName = fileName
      .replace(/\s+/g, "_")
      .replace(/[^a-zA-Z0-9_.-]/g, "");
    const uniqueFileName = `${Date.now()}-${sanitizedFileName}`;

    const filePath = `userImages/${user.UserName.slice(
      0,
      15
    )}/${uniqueFileName}`;

    const file = bucket.file(filePath);

    const [url] = await file.getSignedUrl({
      version: "v4",
      action: "write",
      expires: Date.now() + 15 * 60 * 1000, // 15 min expiry
      contentType: "image/jpeg",
    });

    return NextResponse.json({ uploadUrl: url, storagePath: uniqueFileName });
  } catch (err) {
    console.error("Error generating upload URL:", err);
    return NextResponse.json(
      { error: "Failed to create signed URL" },
      { status: 500 }
    );
  }
}

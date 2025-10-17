import connectDb from "../../../lib/dbConnect";
import reportModel from "@/models/reportUser";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
import encryptDeterministic from "@/Functions/EncryptDeterministic";
import jwt from "jsonwebtoken";

const key = process.env.ENCRYPTION_KEY;
const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    await connectDb();

    const tokenCookie = req.cookies.get("token");
    if (!tokenCookie) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const JWT = tokenCookie.value;

    const decodedToken = jwt.verify(JWT, secret);
    const reporterId = decodedToken.id;

    const { userName, reason } = await req.json();

    if (!userName || !reason) {
      return NextResponse.json(
        { error: "Username and reason are required" },
        { status: 400 }
      );
    }

    const encryptedFriendUserName = encryptDeterministic(userName, key);
    const trimmedReason = reason.trim().toLowerCase();

    const reportedUser = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });
    if (!reportedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    let reportDoc = await reportModel.findOne({
      reportedUserId: reportedUser._id,
    });

    if (!reportDoc) {
      reportDoc = new reportModel({
        reportedUserId: reportedUser._id,
        reasons: { [trimmedReason]: 1 },
        totalReports: 1,
        reporters: [{ reporterId, reason: trimmedReason }],
      });
    } else {
      const alreadyReported = reportDoc.reporters.some(
        (r) => r.reporterId.toString() === reporterId.toString()
      );

      if (alreadyReported) {
        return NextResponse.json(
          { error: "You have already reported this user" },
          { status: 400 }
        );
      }

      const currentCount = reportDoc.reasons.get(trimmedReason) || 0;
      reportDoc.reasons.set(trimmedReason, currentCount + 1);

      reportDoc.totalReports += 1;
      reportDoc.reporters.push({ reporterId, reason: trimmedReason });
      reportDoc.lastReportedAt = new Date();
    }

    await reportDoc.save();

    return NextResponse.json(
      { message: "User reported successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

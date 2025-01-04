const secret = process.env.JWT_SECRET;
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const tokenCookie = req.cookies.get("token");

    if (!tokenCookie) {
      return NextResponse.json(
        { error: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    const JWT = tokenCookie.value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    if (!UserID) {
      return NextResponse.json(
        { error: "Unauthorized: Invalid token" },
        { status: 401 }
      );
    }
    return NextResponse.json({ message: "success" }, { status: 200 });
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return NextResponse.json(
        { error: "Unauthorized: Invalid or expired token" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

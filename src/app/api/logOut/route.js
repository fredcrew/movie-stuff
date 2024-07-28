import { NextResponse } from "next/server";

export async function GET(req) {
  const token = req.cookies.get("token");

  if (token) {
    console.log(token.value);
    const JWT = token.value;

    return NextResponse.json({ JWT }, { status: 201 });
  } else {
    return NextResponse.json({ message: "No token found" }, { status: 404 });
  }
}

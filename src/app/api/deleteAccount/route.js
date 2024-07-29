import { NextResponse } from "next/server";

export async function POST(req) {
  const { password } = await req.json();
  const JWT = await req.cookies.get("token");

  if (!JWT) {
    return NextResponse.json({ message: "no token found" }, { status: 404 });
  }
}

import { NextResponse } from "next/server";

export async function GET(req) {
  console.log("gyjnbghyj");
  try {
    const response = NextResponse.json(
      { message: "Logged out successfully" },
      { status: 201 }
    );
    response.cookies.set("token", "", { expires: new Date(0), path: "/" });

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

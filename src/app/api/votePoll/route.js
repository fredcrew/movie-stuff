import connectDb from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import pollModel from "@/models/pollModel";

export async function GET(req) {
  const url = new URL(req.url);
  const index = Number(url.searchParams.get("index"));

  try {
    await connectDb();

    let poll = await pollModel.find({});

    if (!poll) {
      return NextResponse.json({ error: "No poll found" }, { status: 404 });
    }

    poll = poll[0];

    if (!poll.PollAnswers) {
      return NextResponse.json({ error: "No poll found" }, { status: 404 });
    }

    poll.PollAnswers[index] += 1;

    await poll.save();

    return NextResponse.json({ poll: poll.PollAnswers }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

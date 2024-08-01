import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import Film from "../../../models/FilmDataModel";

export async function GET(req) {
  if (req.method !== "GET") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }

  const mediaID = req.headers.get("authorization");

  try {
    await connectDb();

    if (!mediaID) {
      return NextResponse.json(
        { error: `Authorization header missing` },
        { status: 400 }
      );
    }

    const filmRatings = await Film.findOne({ mediaID });

    if (!filmRatings) {
      return NextResponse.json({ error: "Film not found" }, { status: 404 });
    }

    const filmData = {
      Acting: filmRatings.acting.score,
      Story: filmRatings.story.score,
      Rating: filmRatings.rating.score,
      Directing: filmRatings.directing.score,
      NumberReviews: filmRatings.rating.amount,
    };

    const descriptions = {
      emotionalImpact: filmRatings.EmotionalImpact || 0,
      visuallyStunning: filmRatings.VisuallyStunning || 0,
      thoughtProvoking: filmRatings.ThoughtProvoking || 0,
      stupid: filmRatings.Stupid || 0,
      fun: filmRatings.Fun || 0,
      feelGood: filmRatings.FeelGood || 0,
      inspiring: filmRatings.Inspiring || 0,
      intense: filmRatings.Intense || 0,
    };

    const sortedDescriptions = Object.entries(descriptions)
      .filter(([key, value]) => value > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([key, value]) => ({ [key]: value }));

    return NextResponse.json(
      { ...filmData, sortedDescriptions },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

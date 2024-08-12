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

  const mediaId = req.headers.get("authorization");

  try {
    await connectDb();

    if (!mediaId) {
      return NextResponse.json(
        { error: `Authorization header missing` },
        { status: 400 }
      );
    }

    const filmRatings = await Film.findOne({ mediaId });

    if (!filmRatings) {
      return NextResponse.json({ error: "Film not found" }, { status: 404 });
    }

    const filmData = {
      Acting: filmRatings.acting.score,
      Story: filmRatings.story.score,
      Rating: filmRatings.rating.score,
      NumberReviews: filmRatings.rating.amount,
    };

    const descriptions = {
      feelGood: filmRatings.FeelGood || 0,
      fun: filmRatings.Fun || 0,
      thoughtProvoking: filmRatings.ThoughtProvoking || 0,
      emotionallyImpacting: filmRatings.EmotionallyImpacting || 0,
      powerful: filmRatings.Powerful || 0,
      gripping: filmRatings.Gripping || 0,
      authentic: filmRatings.Authentic || 0,
      moving: filmRatings.Moving || 0,
      stupid: filmRatings.Stupid || 0,
      quirky: filmRatings.Quirky || 0,
      bizarre: filmRatings.Bizarre || 0,
      suspenseful: filmRatings.Suspenseful || 0,
      romantic: filmRatings.Romantic || 0,
      dark: filmRatings.Dark || 0,
      hilarious: filmRatings.Hilarious || 0,
      intimate: filmRatings.Intimate || 0,
      actionPacked: filmRatings.ActionPacked || 0,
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

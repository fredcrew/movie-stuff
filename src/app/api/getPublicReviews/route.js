import connectDb from "../../../lib/dbConnect";
import userRated from "../../../models/RatedFilmsModel";
import { NextResponse } from "next/server";

export async function GET(req) {
  const url = new URL(req.url);
  const mediaId = Number(url.searchParams.get("mediaId"));

  try {
    await connectDb();

    const publicRatings = await userRated.aggregate([
      {
        $match: {
          "Reviews.mediaId": Number(mediaId),
        },
      },
      {
        $unwind: "$Reviews",
      },
      {
        $match: {
          "Reviews.mediaId": Number(mediaId),
        },
      },
      {
        $project: {
          _id: 0,
          review: "$Reviews",
          UserId: "$UserId",
        },
      },
      {
        $sample: { size: 5 },
      },
    ]);

    return NextResponse.json(publicRatings, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

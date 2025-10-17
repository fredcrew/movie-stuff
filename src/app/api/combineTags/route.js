import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userModel from "@/models/userModel";
import userRated from "@/models/RatedFilmsModel";
import connectDb from "@/lib/dbConnect";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    let JWT = req.cookies.get("token");
    if (!JWT) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    JWT = JWT.value;

    await connectDb();

    const decodedToken = jwt.verify(JWT, secret);
    const userId = decodedToken.id;

    const user = await userModel.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "No user found" }, { status: 404 });
    }

    const { selectedTags, combinedValue } = await req.json();

    const cleanCombinedValue = combinedValue.trim().toLowerCase();
    const cleanSelectedTags = selectedTags.map((t) => t.trim().toLowerCase());

    if (cleanSelectedTags.length < 2 || !cleanCombinedValue) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const alreadyTag = user.tags.some(
      (tag) => tag.toLowerCase() === cleanCombinedValue
    );

    if (alreadyTag) {
      return NextResponse.json(
        {
          error: "Combined tag is already in use. Choose a different value.",
        },
        { status: 400 }
      );
    }

    user.tags = Array.from(
      new Set(
        user.tags
          .filter(
            (tag) =>
              !cleanSelectedTags.some(
                (s) => s.toLowerCase() === tag.toLowerCase()
              )
          )
          .concat(cleanCombinedValue)
      )
    );

    const ratedMod = await userRated.findOne({ UserId: userId });
    if (!ratedMod) {
      return NextResponse.json(
        { error: "No rated model found" },
        { status: 404 }
      );
    }

    ratedMod.Reviews.forEach((review) => {
      const hadAnySelected = review.tags.some((tag) =>
        cleanSelectedTags.some((s) => s.toLowerCase() === tag.toLowerCase())
      );

      if (hadAnySelected) {
        review.tags = review.tags.filter(
          (tag) =>
            !cleanSelectedTags.some(
              (s) => s.toLowerCase() === tag.toLowerCase()
            )
        );
        review.tags.push(cleanCombinedValue);
        review.tags = Array.from(new Set(review.tags));
      }
    });

    await user.save();
    await ratedMod.save();

    return NextResponse.json(
      {
        userTags: user.tags,
        ratedData: ratedMod.Reviews.map((r) => ({
          posterPath: r.PosterPath || null,
          tags: r.tags,
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("combineTags error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

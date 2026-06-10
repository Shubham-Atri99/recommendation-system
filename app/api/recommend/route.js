import { supabase } from "../../lib/supabase";
import { getRecommendation } from "../../lib/gemini";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, qualification, experience, profession, goal } = body;

    
    if (!fullName || !email || !qualification || !experience || !profession || !goal) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

   
    const recommendation = await getRecommendation({
      fullName,
      qualification,
      experience,
      profession,
      goal,
    });

    
    const { error: dbError } = await supabase.from("submissions").insert([
      {
        full_name: fullName,
        email,
        qualification,
        years_experience: parseInt(experience, 10),
        profession,
        career_goal: goal,
        recommendation: recommendation.program,
        recommendation_reason: recommendation.reason,
        created_at: new Date().toISOString(),
      },
    ]);

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      
      return NextResponse.json(
        { recommendation, warning: "Recommendation generated but failed to save." },
        { status: 200 }
      );
    }

    return NextResponse.json({ recommendation }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

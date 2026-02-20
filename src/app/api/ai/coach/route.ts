import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { GoogleGenerativeAI } from "@google/generative-ai";
import prisma from "@/lib/prisma";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: "Gemini API Key missing. Please set it in .env" }, { status: 500 });
  }

  const { message, context } = await request.json();

  // Fetch recent tracking data to provide context to the AI
  const recentTrackers = await prisma.dailyTracker.findMany({
    where: { userId: session.user.id },
    orderBy: { date: "desc" },
    take: 7
  });

  const prompt = `
    You are an "AI Spiritual Coach" for a Ramadhan Tracker app called "ImanTrack". 
    Your goal is to provide encouraging, wise, and practical spiritual advice and motivations based on the user's progress.

    User Profile: ${session.user.name || "User"}
    Recent Progress (last 7 days): ${JSON.stringify(recentTrackers)}
    
    Current User Message: "${message}"

    Strict Guidelines:
    1. Respond in a kind, supportive, and Islamic manner.
    2. Keep responses concise and engaging.
    3. If the user is struggling (low tracker counts), provide motivation and easy steps to improve.
    4. Provide specific advice related to Ramadhan, Fasting, Quran and Sunnah.
    5. Use Indonesian (Bahasa Indonesia) as the primary language.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Failed to generate AI response" }, { status: 500 });
  }
}

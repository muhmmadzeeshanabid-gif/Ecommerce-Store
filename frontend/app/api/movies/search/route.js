import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") || "trending popular movies of all time";

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing in environment variables.");
      return NextResponse.json(
        { error: "AI configuration missing (GEMINI_API_KEY)" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    // Using gemini-1.5-flash which is fast and supports JSON output
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `
      You are a movie database search API. The user is searching for: "${query}".
      Provide a list of up to 10 of the best matching movies.
      For each movie, you must find and return the exact metadata.
      It is CRITICAL that the 'imdbId' is correct because we use it to play the movie using third-party embed players.
      
      For the 'posterUrl', use a high-quality poster from image.tmdb.org if you know the exact path. If you don't know the exact TMDB poster path, generate a URL from Unsplash using search keywords related to the movie. E.g., "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500&auto=format&fit=crop" (general cinema) or search terms.
      For 'backdropUrl', use a landscape image representing the movie or movie theme (cinema/theater).
      
      Return ONLY a JSON array of objects. Do not wrap in markdown or anything else.
      
      Each object must match this schema:
      {
        "title": "Exact Movie Title",
        "year": "Release Year",
        "imdbId": "IMDb ID (e.g. tt0111161)",
        "genre": "Genre list (e.g. Drama, Crime)",
        "rating": "IMDb Rating (e.g. 9.3)",
        "description": "Short, engaging movie summary.",
        "posterUrl": "Poster image URL",
        "backdropUrl": "Backdrop landscape image URL"
      }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    
    // Parse the output
    const movies = JSON.parse(text);

    return NextResponse.json({ success: true, data: movies });
  } catch (error) {
    console.error("Movie search error:", error);
    return NextResponse.json(
      { error: `Failed to search movies: ${error.message}` },
      { status: 500 }
    );
  }
}

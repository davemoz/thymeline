import { NextResponse } from "next/server";
import { IRecipe } from "@/types";

// Mock IDs for consistent references
const stepIds = {
  washPotatoes: crypto.randomUUID(),
  chopPotatoes: crypto.randomUUID(),
  seasonPotatoes: crypto.randomUUID(),
  roastPotatoes: crypto.randomUUID(),
  seasonSteak: crypto.randomUUID(),
  searSteak: crypto.randomUUID(),
  restSteak: crypto.randomUUID(),
};

const mockRecipe: IRecipe = {
  id: crypto.randomUUID(),
  title: "Steak and Roasted Potatoes (Mocked)",
  target_completion_time: "19:00", // Default fallback
  steps: [
    {
      id: stepIds.washPotatoes,
      title: "Wash Potatoes",
      duration_minutes: 5,
      active_time_minutes: 5,
      depends_on: [],
      is_parallelizable: true,
    },
    {
      id: stepIds.chopPotatoes,
      title: "Chop Potatoes",
      duration_minutes: 10,
      active_time_minutes: 10,
      depends_on: [stepIds.washPotatoes],
      is_parallelizable: true,
    },
    {
      id: stepIds.seasonPotatoes,
      title: "Season Potatoes",
      duration_minutes: 2,
      active_time_minutes: 2,
      depends_on: [stepIds.chopPotatoes],
      is_parallelizable: true,
    },
    {
      id: stepIds.roastPotatoes,
      title: "Roast Potatoes",
      duration_minutes: 40,
      active_time_minutes: 5,
      depends_on: [stepIds.seasonPotatoes],
      is_parallelizable: false, // Oven doing the work
    },
    {
      id: stepIds.seasonSteak,
      title: "Season Steak",
      duration_minutes: 2,
      active_time_minutes: 2,
      depends_on: [],
      is_parallelizable: true,
    },
    {
      id: stepIds.searSteak,
      title: "Sear Steak",
      duration_minutes: 10,
      active_time_minutes: 10,
      depends_on: [stepIds.seasonSteak],
      is_parallelizable: false, // Requires focus
    },
    {
      id: stepIds.restSteak,
      title: "Rest Steak",
      duration_minutes: 5,
      active_time_minutes: 0,
      depends_on: [stepIds.searSteak],
      is_parallelizable: true,
    },
  ],
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    console.log(`[Mock API] Parsing recipe from URL: ${url}`);
    console.log(`[Mock API] Note: Future versions will use the Gemini API`);

    // Simulate network/LLM delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return NextResponse.json(mockRecipe);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to process recipe URL" },
      { status: 500 },
    );
  }
}

# Project Name: ThymeLine

## 1. Project Overview

A web/mobile application designed to solve the asynchronous timing problem in cooking. Instead of a linear list of steps, the app ingests recipe data, determines task dependencies, and generates a timeline of steps. The user inputs their desired "dinner time," and the app tells them exactly when to start each step to ensure all components finish simultaneously.

## 2. Core Features (MVP)

- **Recipe Builder:** A UI to input a recipe URL, that is parsed into ingredients, steps, and durations.
- **Dependency Mapping:** Gemini AI API integration to determine dependencies between steps (e.g., "Roast Veggies" requires "Chop Veggies" to be completed first) with manual override as a fallback.
- **Reverse-Timeline Engine:** An algorithm that calculates start times based on a target completion time.
- **Interactive Timeline UI:** A visual "Overview" of the cooking schedule (similar to a Gantt chart) optimized for quick viewing/scrolling on a mobile device. This view should be the default view when a user opens a recipe. It should allow the user to see the entire cooking schedule at a glance. It should also allow the user to "skip" a step or "mark it as done" and adjust the timeline accordingly.
- **"Live" Cooking Mode:** A full-screen(on mobile) mode that allows the user to "start" the recipe and simply tap through the steps — right side to go to the next step, left side to go back. This mode should be very simple and easy to use, with large clear text and the entirety of the left- or right-side of the screen should be tappable to advance or go back. It should also allow the user to "skip" a step or "mark it as done".

## 3. Recommended Tech Stack

- **Frontend:** Next.js (React) or Flutter (if targeting native mobile immediately). _Next.js with a mobile-first SCSS-modules design is recommended for the MVP._
- **State Management:** React Context (keep it lightweight).
- **Backend/Database:** Firebase or Supabase for easy syncing and persistent storage of saved recipes.
- **Testing:** Vitest

## 4. Core Data Models

### Recipe Object

```json
{
  "id": "uuid",
  "title": "Steak and Roasted Potatoes",
  "target_completion_time": "19:00",
  "steps": []
}
```

### Step Object

```json
{
  "id": "uuid",
  "title": "Roast Potatoes",
  "duration_minutes": 40,
  "active_time_minutes": 5,
  "depends_on": ["uuid_of_chop_potatoes_step"],
  "is_parallelizable": true
}
```

## 5. Algorithmic Approach (The "Orchestrator")

1.  **Graph Construction:** Treat the recipe as a Directed Acyclic Graph (DAG) where nodes are steps and edges are dependencies.
2.  **Reverse Traversal:** Start from the final target time (e.g., 7:00 PM).
3.  **Calculation:** Subtract the `duration_minutes` of the final steps to find their start times. Recursively calculate the start times of prerequisite steps based on the start times of the steps that depend on them.
4.  **Output:** An ordered array of actionable notifications/events based on the current clock.

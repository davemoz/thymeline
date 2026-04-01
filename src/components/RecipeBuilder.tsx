"use client";

import React, { useState } from "react";
import { useRecipe } from "@/context/RecipeContext";
import { IRecipe } from "@/types";

export default function RecipeBuilder() {
  const { setRecipe, generateAndSetTimeline } = useRecipe();

  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [targetTimeStr, setTargetTimeStr] = useState<string>("19:00"); // Default 7 PM

  const handleParseRecipe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/parse-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error("Failed to parse recipe from URL");
      }

      const recipe: IRecipe = await response.json();

      // Save it into the RecipContext
      setRecipe({
        ...recipe,
        target_completion_time: targetTimeStr,
      });

      // Automatically generate a timeline
      const [hours, minutes] = targetTimeStr.split(":").map(Number);
      const targetDate = new Date();
      targetDate.setHours(hours, minutes, 0, 0);

      generateAndSetTimeline(targetDate);
    } catch (err: unknown) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred during parsing.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "1.5rem",
        border: "1px solid #eaeaea",
        borderRadius: "8px",
        backgroundColor: "#fafafa",
        color: "#333",
      }}
    >
      <h2 style={{ marginBottom: "1rem", marginTop: 0 }}>Import Recipe</h2>
      <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "1.5rem" }}>
        Paste a URL from any cooking blog or recipe site. Powered by Gemini,
        Thymeline will automatically extract all steps, calculate durations, and
        map dependencies!
      </p>

      <form
        onSubmit={handleParseRecipe}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <label
          style={{ display: "flex", flexDirection: "column", fontWeight: 600 }}
        >
          Recipe URL:
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.seriouseats.com/..."
            required
            style={{
              padding: "0.75rem",
              marginTop: "0.5rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </label>

        <label
          style={{ display: "flex", flexDirection: "column", fontWeight: 600 }}
        >
          Target Dinner Time:
          <input
            type="time"
            value={targetTimeStr}
            onChange={(e) => setTargetTimeStr(e.target.value)}
            required
            style={{
              padding: "0.75rem",
              marginTop: "0.5rem",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </label>

        {error && (
          <div
            style={{
              color: "red",
              fontSize: "0.9rem",
              padding: "0.5rem",
              backgroundColor: "#ffe6e6",
              borderRadius: "4px",
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !url}
          style={{
            padding: "1rem",
            backgroundColor: isLoading ? "#999" : "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: isLoading || !url ? "not-allowed" : "pointer",
            transition: "background-color 0.2s",
          }}
        >
          {isLoading
            ? "Parsing with Gemini..."
            : "Analyze Recipe & Generate Timeline"}
        </button>
      </form>
    </div>
  );
}

"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { IRecipe, IScheduledStep } from "@/types";
import { generateTimeline } from "@/utils/timeline";

export type LiveStatus = "idle" | "running" | "paused" | "completed";

interface RecipeContextType {
  // Recipe Data
  activeRecipe: IRecipe | null;
  setRecipe: (recipe: IRecipe) => void;
  clearRecipe: () => void;

  // Timeline Data
  timeline: IScheduledStep[];
  generateAndSetTimeline: (targetTime: Date) => void;

  // Live Mode Status
  liveStatus: LiveStatus;
  startLiveMode: () => void;
  pauseLiveMode: () => void;
  stopLiveMode: () => void;

  // Live Mode Execution Tracking
  currentStepIndex: number;
  completeStep: (stepId: string) => void;
  skipStep: (stepId: string) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [activeRecipe, setActiveRecipe] = useState<IRecipe | null>(null);
  const [timeline, setTimeline] = useState<IScheduledStep[]>([]);
  const [liveStatus, setLiveStatus] = useState<LiveStatus>("idle");
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const setRecipe = (recipe: IRecipe) => {
    setActiveRecipe(recipe);
    // Reset any existing timeline/execution state when a new recipe is loaded
    setTimeline([]);
    setLiveStatus("idle");
    setCurrentStepIndex(0);
  };

  const clearRecipe = () => {
    setActiveRecipe(null);
    setTimeline([]);
    setLiveStatus("idle");
    setCurrentStepIndex(0);
  };

  const generateAndSetTimeline = (targetTime: Date) => {
    if (!activeRecipe) return;
    const generated = generateTimeline(activeRecipe, targetTime);
    setTimeline(generated);
  };

  const startLiveMode = () => {
    if (timeline.length === 0) {
      console.warn("Cannot start live mode without a generated timeline.");
      return;
    }
    setLiveStatus("running");
  };

  const pauseLiveMode = () => setLiveStatus("paused");

  const stopLiveMode = () => {
    setLiveStatus("idle");
    setCurrentStepIndex(0);
  };

  /**
   * Advances the timeline execution sequence
   */
  const handleStepCompletion = () => {
    // In a robust implementation, we might want to check if the stepId actually matches the currentStepIndex,
    // or allow completing out of order. For the MVP, we assume strict linear progression based on the sorted DAG.
    if (currentStepIndex < timeline.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setLiveStatus("completed");
    }
  };

  const completeStep = (stepId: string) => {
    // Future: Could record the actual completion time here
    handleStepCompletion();
  };

  const skipStep = (stepId: string) => {
    // Future: Could trigger a recalculation of the remaining timeline
    handleStepCompletion();
  };

  const value = {
    activeRecipe,
    setRecipe,
    clearRecipe,
    timeline,
    generateAndSetTimeline,
    liveStatus,
    startLiveMode,
    pauseLiveMode,
    stopLiveMode,
    currentStepIndex,
    completeStep,
    skipStep,
  };

  return (
    <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>
  );
}

export function useRecipe() {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error("useRecipe must be used within a RecipeProvider");
  }
  return context;
}

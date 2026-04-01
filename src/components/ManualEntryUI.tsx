"use client";

import { useState } from "react";
import { IRecipe, IStep } from "@/types";
import { generateTimeline } from "@/utils/timeline";

export default function ManualEntryUI() {
  const [targetTimeStr, setTargetTimeStr] = useState<string>("19:00");
  const [steps, setSteps] = useState<IStep[]>([]);
  const [newStep, setNewStep] = useState<Partial<IStep>>({
    title: "",
    duration_minutes: 0,
    active_time_minutes: 0,
    depends_on: [],
    is_parallelizable: true,
  });

  const handleAddStep = () => {
    if (!newStep.title || newStep.duration_minutes === undefined) return;

    const step: IStep = {
      id: crypto.randomUUID(),
      title: newStep.title,
      duration_minutes: Number(newStep.duration_minutes),
      active_time_minutes: Number(newStep.active_time_minutes),
      depends_on: Array.isArray(newStep.depends_on) ? newStep.depends_on : [],
      is_parallelizable: Boolean(newStep.is_parallelizable),
    };

    setSteps([...steps, step]);
    setNewStep({
      title: "",
      duration_minutes: 0,
      active_time_minutes: 0,
      depends_on: [],
      is_parallelizable: true,
    });
  };

  const calculateTimeline = () => {
    const recipe: IRecipe = {
      id: crypto.randomUUID(),
      title: "Manual Recipe",
      target_completion_time: targetTimeStr,
      steps: steps,
    };

    // Calculate actual Date object for target time
    const [hours, minutes] = targetTimeStr.split(":").map(Number);
    const targetDate = new Date();
    targetDate.setHours(hours, minutes, 0, 0);

    const timeline = generateTimeline(recipe, targetDate);

    console.log("--- Generated Timeline ---");
    console.log(`Target Completion Time: ${targetDate.toLocaleTimeString()}`);
    timeline.forEach((step, index) => {
      console.log(
        `${index + 1}. [${step.startTime.toLocaleTimeString()} - ${step.endTime.toLocaleTimeString()}] ${step.title} (${step.duration_minutes}m)`,
      );
    });
    console.log("--------------------------");
    alert("Timeline generated! Please check the console for output.");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem" }}>
      <h2>Manual Entry UI</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Target Completion Time (HH:MM):
          <br />
          <input
            type="time"
            value={targetTimeStr}
            onChange={(e) => setTargetTimeStr(e.target.value)}
          />
        </label>
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "1rem",
          marginBottom: "1rem",
        }}
      >
        <h3>Add Step</h3>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          Title:
          <input
            type="text"
            value={newStep.title || ""}
            onChange={(e) => setNewStep({ ...newStep, title: e.target.value })}
          />
        </label>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>
          Duration (minutes):
          <input
            type="number"
            value={newStep.duration_minutes || 0}
            onChange={(e) =>
              setNewStep({
                ...newStep,
                duration_minutes: e.target.value ? Number(e.target.value) : 0,
              })
            }
          />
        </label>

        {steps.length > 0 && (
          <label style={{ display: "block", marginBottom: "0.5rem" }}>
            Depends On (Hold Cmd/Ctrl to select multiple):
            <br />
            <select
              multiple
              onChange={(e) => {
                const selectedOptions = Array.from(
                  e.target.selectedOptions,
                  (option) => option.value,
                );
                setNewStep({ ...newStep, depends_on: selectedOptions });
              }}
              style={{ width: "100%", minHeight: "100px" }}
            >
              {steps.map((step) => (
                <option key={step.id} value={step.id}>
                  {step.title}
                </option>
              ))}
            </select>
          </label>
        )}

        <button onClick={handleAddStep}>Add Step</button>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <h3>Current Steps ({steps.length})</h3>
        <ul>
          {steps.map((step) => (
            <li key={step.id}>
              {step.title} ({step.duration_minutes}m)
              {step.depends_on.length > 0 &&
                ` - Depends on ${step.depends_on.length} step(s)`}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={calculateTimeline}
        disabled={steps.length === 0}
        style={{ padding: "0.5rem 1rem", fontSize: "1.2rem" }}
      >
        Generate Timeline (Check Console)
      </button>
    </div>
  );
}

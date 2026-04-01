"use client";

import React, { useEffect, useState } from "react";
import { useRecipe } from "@/context/RecipeContext";

export default function LiveCookingMode() {
  const {
    activeRecipe,
    timeline,
    liveStatus,
    startLiveMode,
    pauseLiveMode,
    stopLiveMode,
    currentStepIndex,
    completeStep,
    skipStep,
  } = useRecipe();

  const [currentTime, setCurrentTime] = useState(new Date());

  // Simple clock updating every second
  useEffect(() => {
    if (liveStatus !== "running") return;

    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, [liveStatus]);

  if (!activeRecipe || timeline.length === 0) {
    return null; // Don't show if there's no recipe/timeline active
  }

  const currentStep = timeline[currentStepIndex];

  // Calculate if the current step is overdue
  const isOverdue = currentStep && currentTime > currentStep.startTime;

  if (liveStatus === "idle") {
    return (
      <div
        style={{
          marginTop: "2rem",
          padding: "1.5rem",
          border: "1px solid #0070f3",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h3>Timeline Generated!</h3>
        <p>
          Are you ready to start cooking? Thymeline will guide you based on the
          clock.
        </p>
        <button
          onClick={startLiveMode}
          style={{
            padding: "1rem 2rem",
            fontSize: "1.2rem",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Start Live Mode
        </button>
      </div>
    );
  }

  if (liveStatus === "completed") {
    return (
      <div
        style={{
          marginTop: "2rem",
          padding: "2rem",
          backgroundColor: "#e6ffed",
          border: "1px solid #28a745",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#28a745" }}>Bon Appétit! 🎉</h2>
        <p>All steps are complete. Enjoy your {activeRecipe.title}.</p>
        <button
          onClick={stopLiveMode}
          style={{
            marginTop: "1rem",
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          Finish & Reset
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "2rem",
        padding: "2rem",
        backgroundColor: "#111",
        color: "white",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "1rem",
          color: "#aaa",
        }}
      >
        <span>{activeRecipe.title}</span>
        <span>Target: {activeRecipe.target_completion_time}</span>
      </div>

      <h1
        style={{
          fontSize: "3rem",
          margin: "0 0 2rem 0",
          fontFamily: "monospace",
        }}
      >
        {currentTime.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
      </h1>

      {currentStep ? (
        <div style={{ textAlign: "center", width: "100%" }}>
          <h2
            style={{
              fontSize: "1.2rem",
              color: "#888",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            Current Task ({currentStepIndex + 1} of {timeline.length})
          </h2>

          <div
            style={{
              backgroundColor: isOverdue ? "#ff4d4d" : "#333",
              padding: "2rem",
              borderRadius: "12px",
              margin: "1rem 0",
              transition: "background-color 0.3s",
            }}
          >
            <h3 style={{ fontSize: "2rem", margin: "0 0 1rem 0" }}>
              {currentStep.title}
            </h3>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "2rem",
                fontSize: "1.2rem",
              }}
            >
              <p>
                <strong>Start:</strong>{" "}
                {currentStep.startTime.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              <p>
                <strong>Duration:</strong> {currentStep.duration_minutes}m
              </p>
            </div>
            {isOverdue && (
              <p style={{ fontWeight: "bold", marginTop: "1rem" }}>
                ⚠️ You are behind schedule!
              </p>
            )}
          </div>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              marginTop: "2rem",
            }}
          >
            <button
              onClick={() => completeStep(currentStep.id)}
              style={{
                padding: "1.5rem 3rem",
                fontSize: "1.5rem",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "bold",
                flex: 1,
              }}
            >
              Mark as Done
            </button>
            <button
              onClick={() => skipStep(currentStep.id)}
              style={{
                padding: "1.5rem",
                fontSize: "1.2rem",
                backgroundColor: "transparent",
                border: "2px solid #666",
                color: "#ccc",
                borderRadius: "12px",
                cursor: "pointer",
              }}
            >
              Skip
            </button>
          </div>
        </div>
      ) : null}

      <div
        style={{
          marginTop: "3rem",
          borderTop: "1px solid #333",
          width: "100%",
          paddingTop: "1rem",
        }}
      >
        <h4 style={{ color: "#888" }}>Upcoming Steps:</h4>
        <ul style={{ listStyle: "none", padding: 0, textAlign: "left" }}>
          {timeline
            .slice(currentStepIndex + 1, currentStepIndex + 4)
            .map((step) => (
              <li key={step.id} style={{ color: "#aaa", margin: "0.5rem 0" }}>
                {step.startTime.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}{" "}
                - {step.title} ({step.duration_minutes}m)
              </li>
            ))}
          {timeline.length - currentStepIndex > 4 && (
            <li style={{ color: "#666" }}>
              ...and {timeline.length - currentStepIndex - 4} more
            </li>
          )}
        </ul>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "2rem",
          width: "100%",
        }}
      >
        {liveStatus === "running" ? (
          <button
            onClick={pauseLiveMode}
            style={{
              padding: "0.5rem 1rem",
              background: "transparent",
              border: "1px solid #aaa",
              color: "#aaa",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Pause Timer
          </button>
        ) : (
          <button
            onClick={startLiveMode}
            style={{
              padding: "0.5rem 1rem",
              background: "#0070f3",
              border: "none",
              color: "white",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Resume Timer
          </button>
        )}
        <button
          onClick={stopLiveMode}
          style={{
            marginLeft: "1rem",
            padding: "0.5rem 1rem",
            background: "transparent",
            border: "none",
            color: "#ff4d4d",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          Exit Cooking Mode
        </button>
      </div>
    </div>
  );
}

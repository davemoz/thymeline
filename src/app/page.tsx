"use client";

import styles from "./page.module.css";
import ManualEntryUI from "@/components/ManualEntryUI";
import RecipeBuilder from "@/components/RecipeBuilder";
import LiveCookingMode from "@/components/LiveCookingMode";
import { useRecipe } from "@/context/RecipeContext";

export default function Home() {
  const { activeRecipe } = useRecipe();

  return (
    <div className={styles.page} style={{ padding: "2rem" }}>
      <header
        className={styles.header}
        style={{ textAlign: "center", marginBottom: "2rem" }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: 800 }}>Thymeline</h1>
        <p>Perfect timing, every time.</p>
      </header>

      <main className={styles.main}>
        {activeRecipe ? (
          <LiveCookingMode />
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            <RecipeBuilder />
            <div style={{ width: "100%", maxWidth: "600px" }}>
              <h3
                style={{
                  textAlign: "center",
                  color: "#666",
                  borderBottom: "1px solid #ddd",
                  paddingBottom: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                Or Try Manual Entry Override
              </h3>
              <ManualEntryUI />
            </div>
          </div>
        )}
      </main>

      <footer
        className={styles.footer}
        style={{
          textAlign: "center",
          marginTop: "4rem",
          color: "#888",
          fontSize: "0.9rem",
        }}
      >
        <p>
          Thymeline MVP - Testing Reverse-Timeline Algorithm with Gemini API
        </p>
      </footer>
    </div>
  );
}

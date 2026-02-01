import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F9D8A",
        primaryDark: "#0B7C6B",
        accent: "#F87171",
        teal: "#14B8A6",
        warning: "#F59E0B",
        emergency: "#DC2626",
        background: "#FFFFFF",
        section: "#F1F5F9",
        card: "#FFFFFF",
        footer: "#0F172A",
        heading: "#1E293B",
        body: "#1E293B",
        muted: "#64748B"
      },
      fontFamily: {
        heading: ["var(--font-inter)", "Inter", "SF Pro Display", "SF Pro Text", "system-ui", "sans-serif"],
        body: ["var(--font-source-sans)", "Source Sans 3", "SF Pro Text", "SF Pro Display", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 8px 24px rgba(15, 23, 42, 0.08)",
        card: "0 10px 30px rgba(15, 23, 42, 0.08)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem"
      }
    }
  },
  plugins: []
};

export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#14181b",
        "bg-alt": "#191e22",
        surface: "#1e2529",
        "surface-2": "#232b30",
        border: "#2b333a",
        text: "#e9edee",
        muted: "#8ea0a6",
        accent: "#3ecf8e",
        "accent-soft": "rgba(62, 207, 142, 0.14)",
        "accent-2": "#f2a65a",
        danger: "#f2716d",
        gutter: "#4b565c",
        prop: "#7fd8c2",
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1100px",
      },
      keyframes: {
        blink: { "50%": { opacity: 0 } },
        shimmer: { to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        shimmer: "shimmer 1.4s infinite",
      },
      boxShadow: {
        editor: "0 20px 60px -20px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};

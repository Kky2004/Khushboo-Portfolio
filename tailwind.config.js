/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        // Semantic tokens – values live in src/index.css (:root = light, .dark = dark)
        bg: token("bg"), // #1b2438 page background
        alt: token("alt"), // #212c43 alternate sections
        surface: token("surface"), // #26324c cards
        line: token("line"), // #36456a borders
        fg: token("fg"), // #e8ecf6 main text
        muted: token("muted"), // #a3adc8 secondary text
        accent: {
          DEFAULT: token("accent"), // #a78bfa
          hover: token("accent-hover"), // #c4b5fd
          fg: token("accent-fg"), // text on accent
        },
        success: token("success"),
        danger: token("danger"),
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "62ch",
      },
      boxShadow: {
        // Soft, subtle depth – no glows
        card: "0 1px 2px rgb(8 12 24 / 0.2), 0 6px 16px -8px rgb(8 12 24 / 0.3)",
      },
      keyframes: {
        blink: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: {
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

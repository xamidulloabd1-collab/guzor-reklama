import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "var(--bg-primary)",
          2: "var(--bg-secondary)",
          3: "var(--bg-tertiary)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
        },
        accent: {
          orange: "#FF6B24",
          amber: "#FFAA45",
        },
      },
      letterSpacing: { tightest: "-0.04em" },
      maxWidth: { container: "1400px" },
    },
  },
  plugins: [],
};
export default config;

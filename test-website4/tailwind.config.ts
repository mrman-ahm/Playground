import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#080808",
        void: "#0D0D0D",
        bone: "#E9E5DC",
        aluminium: "#A6A19A",
        filament: "#FAF6EE",
        amber: {
          emitter: "#F4B266",
        },
        cool: {
          emitter: "#D8E2EC",
        },
        hairline: "rgba(233, 229, 220, 0.12)",
        "hairline-active": "rgba(233, 229, 220, 0.35)",
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      letterSpacing: {
        monumental: "-0.04em",
        technical: "0.2em",
        "ultra-wide": "0.35em",
      },
    },
  },
  plugins: [],
} satisfies Config;

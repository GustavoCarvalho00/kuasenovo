import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FBFDFA", // Cor de fundo do seu design
        foreground: "#111A13", // Texto principal
        border: "#E1E6E2",
        card: "#FFFFFF",
        primary: {
          DEFAULT: "#111A13",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#F1F5F2",
          foreground: "#111A13",
        },
        moss: {
          DEFAULT: "#3A7D44", // Cor do ícone da folha
        },
        accent: {
          DEFAULT: "#10B981", // Emerald accent
        },
        muted: {
          DEFAULT: "#F1F5F2",
          foreground: "#6B7D71",
        },
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { forest: "#18352B", lime: "#E5B92F", cream: "#F7F2E7", ink: "#20231F" },
    fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"] }
  }},
  plugins: []
};
export default config;

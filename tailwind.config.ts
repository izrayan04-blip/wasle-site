import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#0A0E14",
        "deep-navy": "#0F1624",
        titanium: "#2A2F38",
        graphite: "#50565F",
        mist: "#AEB7C4",
        "arctic-white": "#F5F7FA",
        "electric-blue": "#00B6FF",
        "neon-cyan": "#00E5FF",
        "mission-amber": "#FF9A00",
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "sans-serif"],
        sans: ["var(--font-raleway)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
        pill: "999px",
      },
      boxShadow: {
        glow: "0 0 24px rgba(0,182,255,0.18)",
        "glow-strong": "0 0 48px rgba(0,182,255,0.30)",
        card: "0 8px 40px rgba(0,0,0,0.45)",
      },
      letterSpacing: {
        kicker: "0.18em",
      },
      keyframes: {
        "gradient-drift": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(4%,-3%,0) scale(1.08)" },
        },
        "gradient-drift-2": {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1.05)" },
          "50%": { transform: "translate3d(-5%,4%,0) scale(1)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-node": {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "50%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
        "twinkle": {
          "0%,100%": { opacity: "0", transform: "translateY(0) scale(0.5)" },
          "50%": { opacity: "1", transform: "translateY(-6px) scale(1)" },
        },
      },
      animation: {
        "gradient-drift": "gradient-drift 26s ease-in-out infinite",
        "gradient-drift-2": "gradient-drift-2 32s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "pulse-node": "pulse-node 3s ease-in-out infinite",
        scan: "scan 6s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "auth-gradient":
          "radial-gradient(circle at 15% 15%, rgba(30, 64, 175, 0.2), transparent 35%), radial-gradient(circle at 85% 85%, rgba(30, 58, 138, 0.14), transparent 42%), linear-gradient(135deg, #eff6ff 0%, #ffffff 45%, #e2e8f0 100%)",
      },
    },
  },
  plugins: [],
};

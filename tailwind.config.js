/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  corePlugins: {
    preflight: false,
  },
  theme: {
    screens: {
      sm: "601px",
      md: "901px",
      lg: "1101px",
    },
    extend: {
      colors: {
        bleu: "#131c2e",
        vert: "#42e695",
        jaune: "#ffc107",
        gris: "#f4f4f4",
        noir: "#0a0a0a",
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        code: ["\"JetBrains Mono\"", "ui-monospace", "monospace"],
      },
      spacing: {
        marge: "var(--marge-page)",
      },
      backgroundImage: {
      degrade: "linear-gradient(90deg, #42e695 0%, #3bb2b8 100%)",
      "header-tech": "url('../images/header-tech.svg'), linear-gradient(90deg, #000000 0%, #111111 55%, #1c1c1c 100%)",
      hero: "linear-gradient(90deg, rgba(255, 255, 255, 0.85) 0%, rgba(220, 224, 230, 0.75) 100%), url('../images/bg-header.png')",
    },
    },
  },
  plugins: [],
}

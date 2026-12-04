/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Custom Font Family
      fontFamily: {
        primary: ["Inter", "sans-serif"],
        secondary: ["Roboto", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
        serif: ["Source Serif 4", "serif"],
      },

      // Custom Font Sizes
      fontSize: {
        xs: "12px",
        sm: "14px",
        base: "16px",
        lg: "18px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "30px",
        "4xl": "36px",
        "5xl": "48px",
      },

      // Custom Font Weights
      fontWeight: {
        regular: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
      },
      boxShadow: {
        crm: "0px 2px 8px 0px rgba(0, 0, 0, 0.06)",
      },
      dropShadow: {
         crm: "0px 2px 8px 0px rgba(0, 0, 0, 0.06)",
      },
      colors: {
        primary: "#000A49",
        secondary: "#EDC27F",
        background: "#F7F8FA",
        white: "#FFFFFF",
        body_txt: "#343A46",
        section_head: "#252B3B",
        warning: "#C62828",
        warning_pg: "#FCE8E8",
        success: "#25845A",
        success_pg: "#E5F4EC",
        pending: "#D99A2B",
        pending_pg: "#FFF2D9",
        grey: "#737B89",
        referral: "#258A83",
        digital: "#7865B5",
        walkin: "#D99A2B",
        entity_cus: "#64748B",
        card_bg: "#EEF1FA",
        progress_bg: "#C4CCE3",
        border: "#E3E6EC",
      },
      backgroundImage: {
        "crm-gradient":
          "linear-gradient(180deg, #E9EDF6 0%, #F5F7FB 50%, #E5EAF4 100%)",
      },
    },
  },
  plugins: [],
};

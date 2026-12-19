// Single source of truth for the visual language. The look is unchanged
// (charcoal + light grey, white cards, Nunito); what is new is that every
// size, space and gap comes from these scales instead of ad-hoc pixel values.
export const theme = {
  color: {
    ink: "#262626", // dark sections, primary text
    white: "#ffffff", // fixed white (hero button, skill tiles)
    // The next group switches with the system colour scheme (variables live in GlobalStyle).
    paper: "var(--paper)", // light sections
    text: "var(--text)", // primary text on paper
    card: "var(--card)", // cards, fields, dots
    cardText: "var(--card-text)",
    textMuted: "var(--text-muted)",
    line: "var(--line)",
    danger: "var(--danger)",
    success: "#1b6e3c",
    onDark: "#ffffff",
    onDarkMuted: "rgba(255, 255, 255, 0.86)",
  },
  font: {
    sans: '"Nunito Variable", "Nunito", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  // Fluid type scale. Step names say where it is used; sizes keep the original proportions.
  step: {
    caption: "clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)",
    body: "clamp(1rem, 0.96rem + 0.2vw, 1.125rem)",
    lead: "clamp(1.125rem, 1.04rem + 0.45vw, 1.375rem)",
    h4: "clamp(1.2rem, 1.12rem + 0.45vw, 1.5rem)",
    h3: "clamp(1.4rem, 1.2rem + 1vw, 2rem)",
    h2: "clamp(1.9rem, 1.5rem + 1.9vw, 2.5rem)",
    h1: "clamp(2.25rem, 1.6rem + 2.8vw, 3.25rem)",
  },
  // 4px-based spacing scale: use these for every margin, padding and gap.
  space: {
    1: "0.25rem", // 4
    2: "0.5rem", // 8
    3: "0.75rem", // 12
    4: "1rem", // 16
    5: "1.5rem", // 24
    6: "2rem", // 32
    7: "3rem", // 48
    8: "4rem", // 64
    9: "6rem", // 96
  },
  // Layout rhythm built on the scale.
  layout: {
    container: "62.5rem", // 1000px, as before
    narrow: "44rem", // timeline / forms (about 700px)
    prose: "42rem",
    gutter: "clamp(1.25rem, 5vw, 3.125rem)", // horizontal page padding (was a fixed 50px)
    sectionSpace: "clamp(4rem, 9vw, 7rem)", // vertical padding of every section
  },
  radius: { sm: "5px", pill: "50px" },
  shadow: {
    // same soft stack as the original cards
    card:
      "0 0 0 rgba(3, 7, 18, 0.1), 0 1px 1px rgba(3, 7, 18, 0.08), 0 1px 1px rgba(3, 7, 18, 0.06), 0 3px 3px rgba(3, 7, 18, 0.04), 0 4px 4px rgba(3, 7, 18, 0.02)",
    button: "0 3px 6px #00000029",
    buttonHover: "0 8px 10px #00000039",
  },
  // Mobile-first; the 2-column timeline needs room, so it starts at 40em (was 425px and cramped).
  media: {
    sm: "@media (min-width: 40em)",
    md: "@media (min-width: 48em)",
    lg: "@media (min-width: 64em)",
  },
};

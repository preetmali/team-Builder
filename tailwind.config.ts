import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-background": "rgb(var(--c-on-background) / <alpha-value>)",
        "error": "rgb(var(--c-error) / <alpha-value>)",
        "surface-container": "rgb(var(--c-surface-container) / <alpha-value>)",
        "on-surface": "rgb(var(--c-on-surface) / <alpha-value>)",
        "secondary-container": "rgb(var(--c-secondary-container) / <alpha-value>)",
        "on-secondary": "rgb(var(--c-on-secondary) / <alpha-value>)",
        "surface-container-lowest": "rgb(var(--c-surface-container-lowest) / <alpha-value>)",
        "on-surface-variant": "rgb(var(--c-on-surface-variant) / <alpha-value>)",
        "surface-container-highest": "rgb(var(--c-surface-container-highest) / <alpha-value>)",
        "surface-variant": "rgb(var(--c-surface-variant) / <alpha-value>)",
        "on-tertiary-fixed": "rgb(var(--c-on-tertiary-fixed) / <alpha-value>)",
        "secondary-fixed-dim": "rgb(var(--c-secondary-fixed-dim) / <alpha-value>)",
        "primary": "rgb(var(--c-primary) / <alpha-value>)",
        "secondary": "rgb(var(--c-secondary) / <alpha-value>)",
        "surface-tint": "rgb(var(--c-surface-tint) / <alpha-value>)",
        "primary-container": "rgb(var(--c-primary-container) / <alpha-value>)",
        "on-primary-fixed-variant": "rgb(var(--c-on-primary-fixed-variant) / <alpha-value>)",
        "on-primary": "rgb(var(--c-on-primary) / <alpha-value>)",
        "on-tertiary-container": "rgb(var(--c-on-tertiary-container) / <alpha-value>)",
        "background": "rgb(var(--c-background) / <alpha-value>)",
        "on-error": "rgb(var(--c-on-error) / <alpha-value>)",
        "surface-dim": "rgb(var(--c-surface-dim) / <alpha-value>)",
        "primary-fixed-dim": "rgb(var(--c-primary-fixed-dim) / <alpha-value>)",
        "surface": "rgb(var(--c-surface) / <alpha-value>)",
        "inverse-on-surface": "rgb(var(--c-inverse-on-surface) / <alpha-value>)",
        "outline-variant": "rgb(var(--c-outline-variant) / <alpha-value>)",
        "on-secondary-fixed-variant": "rgb(var(--c-on-secondary-fixed-variant) / <alpha-value>)",
        "on-primary-fixed": "rgb(var(--c-on-primary-fixed) / <alpha-value>)",
        "inverse-primary": "rgb(var(--c-inverse-primary) / <alpha-value>)",
        "tertiary-container": "rgb(var(--c-tertiary-container) / <alpha-value>)",
        "inverse-surface": "rgb(var(--c-inverse-surface) / <alpha-value>)",
        "tertiary-fixed-dim": "rgb(var(--c-tertiary-fixed-dim) / <alpha-value>)",
        "on-secondary-container": "rgb(var(--c-on-secondary-container) / <alpha-value>)",
        "primary-fixed": "rgb(var(--c-primary-fixed) / <alpha-value>)",
        "on-secondary-fixed": "rgb(var(--c-on-secondary-fixed) / <alpha-value>)",
        "tertiary-fixed": "rgb(var(--c-tertiary-fixed) / <alpha-value>)",
        "on-tertiary-fixed-variant": "rgb(var(--c-on-tertiary-fixed-variant) / <alpha-value>)",
        "surface-container-high": "rgb(var(--c-surface-container-high) / <alpha-value>)",
        "tertiary": "rgb(var(--c-tertiary) / <alpha-value>)",
        "on-tertiary": "rgb(var(--c-on-tertiary) / <alpha-value>)",
        "surface-bright": "rgb(var(--c-surface-bright) / <alpha-value>)",
        "error-container": "rgb(var(--c-error-container) / <alpha-value>)",
        "surface-container-low": "rgb(var(--c-surface-container-low) / <alpha-value>)",
        "outline": "rgb(var(--c-outline) / <alpha-value>)",
        "on-error-container": "rgb(var(--c-on-error-container) / <alpha-value>)",
        "secondary-fixed": "rgb(var(--c-secondary-fixed) / <alpha-value>)",
        "on-primary-container": "rgb(var(--c-on-primary-container) / <alpha-value>)",
        "primary-hover": "rgb(var(--c-primary-hover) / <alpha-value>)",
        "lavender": "rgb(var(--c-lavender) / <alpha-value>)",
        "text-main": "rgb(var(--c-text-main) / <alpha-value>)",
        "text-secondary": "rgb(var(--c-text-secondary) / <alpha-value>)",
        "text-muted": "rgb(var(--c-text-muted) / <alpha-value>)",
        "border-subtle": "rgb(var(--c-border-subtle) / <alpha-value>)",
        "success": "rgb(var(--c-success) / <alpha-value>)",
        "danger": "rgb(var(--c-danger) / <alpha-value>)",
        "secondary-soft": "rgb(var(--c-secondary-soft) / <alpha-value>)",
        "code-bg": "rgb(var(--c-code-bg) / <alpha-value>)",
        "primary-soft": "rgb(var(--c-primary-soft) / <alpha-value>)",
        "success-soft": "rgb(var(--c-success-soft) / <alpha-value>)",
        "success-text": "rgb(var(--c-success-text) / <alpha-value>)",
        "warning": "rgb(var(--c-warning) / <alpha-value>)",
        "warning-soft": "rgb(var(--c-warning-soft) / <alpha-value>)",
        "warning-text": "rgb(var(--c-warning-text) / <alpha-value>)",
        "nav-active-bg": "rgb(var(--c-nav-active-bg) / <alpha-value>)",
        "nav-active-text": "rgb(var(--c-nav-active-text) / <alpha-value>)",
        "nav-text": "rgb(var(--c-nav-text) / <alpha-value>)",
        "nav-hover-text": "rgb(var(--c-nav-hover-text) / <alpha-value>)",
        "nav-hover-bg": "rgb(var(--c-nav-hover-bg) / <alpha-value>)",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        "margin-desktop": "3rem",
        "space-lg": "1.5rem",
        "gutter-tablet": "1.5rem",
        "space-xl": "2.5rem",
        "space-md": "1rem",
        "space-xs": "0.25rem",
        "gutter-desktop": "2rem",
        "gutter": "1rem",
        "margin": "1rem",
        "space-sm": "0.5rem",
        "margin-tablet": "1.5rem",
      },
      fontFamily: {
        "label-md": ["Inter", "sans-serif"],
        "body-lg": ["Inter", "sans-serif"],
        "display-hero": ["Plus Jakarta Sans", "sans-serif"],
        "label-lg": ["Inter", "sans-serif"],
        "headline-sm": ["Plus Jakarta Sans", "sans-serif"],
        "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
        "display-hero-mobile": ["Plus Jakarta Sans", "sans-serif"],
        "label-sm": ["Inter", "sans-serif"],
        "headline-md": ["Plus Jakarta Sans", "sans-serif"],
        "headline-lg-mobile": ["Plus Jakarta Sans", "sans-serif"],
        "body-sm": ["Inter", "sans-serif"],
        "metric-display": ["Plus Jakarta Sans", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "headline": ["Plus Jakarta Sans", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"],
      },
      fontSize: {
              "label-md": [
                      "12px",
                      {
                              "lineHeight": "16px",
                              "letterSpacing": "0.015em",
                              "fontWeight": "600"
                      }
              ],
              "body-lg": [
                      "16px",
                      {
                              "lineHeight": "26px",
                              "letterSpacing": "-0.005em",
                              "fontWeight": "400"
                      }
              ],
              "display-hero": [
                      "40px",
                      {
                              "lineHeight": "48px",
                              "letterSpacing": "-0.02em",
                              "fontWeight": "800"
                      }
              ],
              "label-lg": [
                      "14px",
                      {
                              "lineHeight": "20px",
                              "letterSpacing": "0.01em",
                              "fontWeight": "600"
                      }
              ],
              "headline-sm": [
                      "18px",
                      {
                              "lineHeight": "24px",
                              "letterSpacing": "-0.005em",
                              "fontWeight": "600"
                      }
              ],
              "headline-lg": [
                      "32px",
                      {
                              "lineHeight": "40px",
                              "letterSpacing": "-0.015em",
                              "fontWeight": "700"
                      }
              ],
              "display-hero-mobile": [
                      "30px",
                      {
                              "lineHeight": "38px",
                              "letterSpacing": "-0.015em",
                              "fontWeight": "700"
                      }
              ],
              "label-sm": [
                      "11px",
                      {
                              "lineHeight": "14px",
                              "letterSpacing": "0.025em",
                              "fontWeight": "700"
                      }
              ],
              "headline-md": [
                      "22px",
                      {
                              "lineHeight": "28px",
                              "letterSpacing": "-0.01em",
                              "fontWeight": "600"
                      }
              ],
              "headline-lg-mobile": [
                      "24px",
                      {
                              "lineHeight": "32px",
                              "letterSpacing": "-0.01em",
                              "fontWeight": "700"
                      }
              ],
              "body-sm": [
                      "12px",
                      {
                              "lineHeight": "18px",
                              "letterSpacing": "0.005em",
                              "fontWeight": "400"
                      }
              ],
              "metric-display": [
                      "28px",
                      {
                              "lineHeight": "32px",
                              "letterSpacing": "-0.02em",
                              "fontWeight": "700"
                      }
              ],
              "body-md": [
                      "14px",
                      {
                              "lineHeight": "22px",
                              "letterSpacing": "0em",
                              "fontWeight": "400"
                      }
              ]
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      },
      backdropBlur: {
        xs: "4px",
      },
      keyframes: {
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "slide-up": "slide-up 0.28s ease-out",
      },
    },
  },
  plugins: [forms, containerQueries],
};

export default config;

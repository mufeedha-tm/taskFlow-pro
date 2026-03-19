import { alpha, createTheme } from "@mui/material/styles";

const colorTokens = {
  light: {
    primary: "#0f766e",
    secondary: "#ea580c",
    background: "#f7f3eb",
    paper: "rgba(255, 252, 247, 0.84)",
    text: "#10221b",
    muted: "#5b6d67",
    outline: "rgba(16, 34, 27, 0.12)",
  },
  dark: {
    primary: "#5eead4",
    secondary: "#fb923c",
    background: "#071411",
    paper: "rgba(9, 24, 20, 0.82)",
    text: "#ecfdf5",
    muted: "#9eb8b0",
    outline: "rgba(190, 242, 230, 0.12)",
  },
};

export const getAppTheme = (mode = "light") => {
  const palette = colorTokens[mode];

  return createTheme({
    palette: {
      mode,
      primary: { main: palette.primary },
      secondary: { main: palette.secondary },
      background: {
        default: palette.background,
        paper: palette.paper,
      },
      text: {
        primary: palette.text,
        secondary: palette.muted,
      },
      divider: palette.outline,
    },
    shape: {
      borderRadius: 24,
    },
    typography: {
      fontFamily: '"Space Grotesk", "Trebuchet MS", "Segoe UI", sans-serif',
      h1: { fontSize: "clamp(2.8rem, 5vw, 4.8rem)", fontWeight: 700, lineHeight: 0.95 },
      h2: { fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 700, lineHeight: 1 },
      h3: { fontSize: "clamp(1.7rem, 3vw, 2.4rem)", fontWeight: 700 },
      h4: { fontSize: "clamp(1.5rem, 2vw, 2rem)", fontWeight: 700 },
      h5: { fontSize: "1.15rem", fontWeight: 700 },
      h6: { fontSize: "1rem", fontWeight: 700 },
      button: {
        fontWeight: 700,
        letterSpacing: "0.01em",
        textTransform: "none",
      },
      body1: {
        lineHeight: 1.7,
      },
      body2: {
        lineHeight: 1.65,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ":root": {
            colorScheme: mode,
          },
          html: {
            scrollBehavior: "smooth",
          },
          body: {
            backgroundColor: palette.background,
            backgroundImage:
              mode === "light"
                ? "radial-gradient(circle at 20% 20%, rgba(15,118,110,0.18), transparent 28%), radial-gradient(circle at 80% 0%, rgba(234,88,12,0.18), transparent 24%), linear-gradient(180deg, #fcfaf6 0%, #f7f3eb 55%, #efe8dc 100%)"
                : "radial-gradient(circle at 20% 20%, rgba(94,234,212,0.16), transparent 30%), radial-gradient(circle at 80% 0%, rgba(251,146,60,0.14), transparent 26%), linear-gradient(180deg, #06100e 0%, #071411 55%, #0a1d18 100%)",
          },
          "#root": {
            minHeight: "100vh",
          },
          "::selection": {
            backgroundColor: alpha(palette.secondary, 0.24),
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            border: `1px solid ${palette.outline}`,
            backdropFilter: "blur(18px)",
            boxShadow:
              mode === "light"
                ? "0 24px 70px rgba(34, 53, 46, 0.12)"
                : "0 24px 70px rgba(0, 0, 0, 0.36)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 28,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 20,
            minHeight: 46,
          },
          contained: {
            boxShadow: "none",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            fontWeight: 700,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: "none",
            backgroundImage: "none",
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: "none",
            border: `1px solid ${palette.outline}`,
            backdropFilter: "blur(20px)",
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 28,
            backgroundImage: "none",
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: "outlined",
        },
      },
    },
  });
};

export default getAppTheme;

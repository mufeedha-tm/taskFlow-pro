import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#4f46e5" },
    secondary: { main: "#f43f5e" },
    background: { default: "#f3f4f6", paper: "#ffffff" },
  },
  typography: { fontFamily: "'Roboto', sans-serif", h4: { fontWeight: 700 }, h5: { fontWeight: 600 } },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 8, textTransform: "none" } } },
    MuiPaper: { styleOverrides: { root: { borderRadius: 12 } } },
  },
});

export default theme;

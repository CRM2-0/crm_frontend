import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#000A49", contrastText: "#fff" },
    secondary: { main: "#EDC27F" },
    success: { main: "#25845A" },
    warning: { main: "#D99A2B" },
    error: { main: "#C62828" },
    background: { default: "#f6f7fa", paper: "#fff" },
    text: { primary: "#111a35", secondary: "#343A46" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    h5: { fontWeight: 700 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: {
      styleOverrides: {
        root: {
          borderColor: "#e8ebf1",
          boxShadow: "0 2px 8px rgba(18, 32, 69, .04)",
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { borderColor: "#e8ebf1" } } },
    MuiTableCell: {
      styleOverrides: {
        head: { color: "#68728a", fontWeight: 700, whiteSpace: "nowrap" },
        body: { borderColor: "#edf0f5" },
      },
    },
  },
});

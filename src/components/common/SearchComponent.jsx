import { Box, InputBase } from "@mui/material";
import search from "../../assets/icons/search.svg";

export default function SearchComponent({
  placeholder = "Search...",
  value,
  onChange,
  width = "100%",
  height = "40px",
  backgroundColor = "#F7F8FA",
  borderRadius = "23px",
  fontSize = "14px",
  iconSize = 40,
  name,
}) {
  return (
    <Box
      tabIndex={0}
      sx={{
        display: "flex",
        alignItems: "center",
        width,
        height,
        backgroundColor,
        borderRadius,
        border: "1.5px solid #E3E6EC",
        padding: "8px 12px",
        gap: "12px",
        boxSizing: "border-box",
        transition: "all 0.2s ease",
        outline: "none",

        "&:hover": {
          borderColor: "#B9C0CC",
        },

        "&:focus, &:focus-within": {
          border: "2px solid #3699DB",
          boxShadow: "0 0 0 3px rgba(54, 153, 219, 0.20)",
        },
      }}
    >
      <img src={search} className="font-medium font-primary " />
      <InputBase
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        fullWidth
        sx={{
          fontFamily: "Inter, sans-serif",
          fontSize: fontSize,
          fontWeight: 400,
          color: "#343A46",
          "& input::placeholder": {
            color: "#343A46",
            opacity: 1,
          },
        }}
      />
    </Box>
  );
}

import { Box, InputBase } from "@mui/material";
import search from "../../assets/icons/search.svg";

export default function SearchComponent({
  placeholder = "Search",
  value = "",
  onChange,
  width = "100%",
  height = "100px",
  backgroundColor = "#F7F8FA",
  borderRadius = "23px",
  fontSize = "36px",
  iconSize = 40,
  name,
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: width,
        height: height,
        backgroundColor: backgroundColor,
        borderRadius: borderRadius,
        padding: "0 30px",
        gap: "24px",
        boxSizing: "border-box",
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
          fontSize: 14,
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

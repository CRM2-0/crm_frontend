import Button from "@mui/material/Button";

export default function ButtonComponent({
  label,
  onClick,
  width = "120px",
  height = "40px",
  backgroundColor = "#FFFFFF",
  color = "#343A46",
  border = null,
  fontSize="14px",
  fontWeight=500,
  padding,
}) {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      sx={{
        width,
        height,
        backgroundColor,
        color,
        border: border,
        borderRadius: "6px",
        fontSize,
        fontWeight,
        padding,
        fontFamily: "Inter, sans-serif",
        textTransform: "none",
        boxShadow: "none",
        "&:hover": {
          backgroundColor,
          opacity: 0.9,
          boxShadow: "none",
        },
      }}
    >
      {label}
    </Button>
  );
}

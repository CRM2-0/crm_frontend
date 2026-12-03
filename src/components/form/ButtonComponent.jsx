import Button from "@mui/material/Button";

export default function ButtonComponent({
  label,
  width = "100%",
  height = "148px",
  onClick,
  backgroundColor="#FFFFFF",
  border
}) {
  return (
    <Button
      variant="outlined"
      onClick={onClick}
      sx={{
        width: width,
        height: height,
        border: border,
        borderRadius: "6px",
        color: "#343A46",
        backgroundColor: backgroundColor,
        fontSize: "14px",
        fontWeight: 500,
        fontFamily: "Inter, sans-serif",
        textTransform: "none",
        boxShadow: "none",
        "&:hover": {
          border: "1.5px solid #B9C0CC",
          backgroundColor: "#F9FAFC",
          boxShadow: "none",
        },
      }}
    >
      {label}
    </Button>
  );
}

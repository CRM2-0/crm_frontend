import { Box, Card, CardContent, Typography } from "@mui/material";

// Change this to the serif font your project uses for headings
const SERIF = '"Source Serif 4", "Lora", Georgia, serif';

export default function MetricCard({
  label,
  value,
  icon: Icon,
  valueColor = "#0a174e", // value text colour
  iconBg = "#efbd73", // icon box colour (same tan on every card)
  img: Img,
  accent = "#efbd73",
  trend,
}) {
  return (
    <Card
      variant="outlined"
      className="h-full"
      sx={{
        borderRadius: "8px",
        borderColor: "#e8eaf0",
        boxShadow: "0 1px 3px rgba(16, 24, 40, 0.06)",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
          p: "14px !important", // removes MUI's extra 24px bottom padding
        }}
      >
        <Box className="min-w-0">
          {/* Label */}
          <Typography
            component="h2"
            className="font-primary text-sm text-body_txt"
            sx={{
              margin: 0,
              lineHeight: "20px",
            }}
          >
            {label}
          </Typography>

          {/* Dynamic Value */}
          <h2
            className="font-primary font-serif font-semibold text-2xl"
            style={{
              color: valueColor || "#00094a",
              margin: "6px 0 0 0",
              lineHeight: "30px",
              marginTop: 20,
            }}
          >
            {value}
          </h2>

          {trend && (
            <Typography variant="caption" color="text.secondary">
              {trend}
            </Typography>
          )}
        </Box>

        {Icon && (
          <Box
            sx={{
              width: 32,
              height: 32,
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              borderRadius: "8px",
              bgcolor: iconBg,
              color: "#fff",
            }}
          >
            <Icon sx={{ fontSize: 18 }} />
          </Box>
        )}
        {Img && <img src={Img} height={32} width={32} />}
      </CardContent>
    </Card>
  );
}

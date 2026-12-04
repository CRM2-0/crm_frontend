import { Box, Card, CardContent, Typography } from "@mui/material";

// Change this to the serif font your project uses for headings
const SERIF = '"Source Serif 4", "Lora", Georgia, serif';

export default function MetricCard({
  label,
  value,
  icon: Icon,
  valueColor = "#0a174e", // value text colour
  iconBg = "#efbd73", // icon box colour (same tan on every card)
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
          {/* line-height 32px matches the icon height so label and icon centre-align */}
          <Typography
            component="h2"
            className="font-primary"
            sx={{
              fontSize: 14,
              fontWeight: 500,
              lineHeight: "32px",
              color: "#1f2937",
            }}
          >
            {label}
          </Typography>

          <Typography
            noWrap
            sx={{
              mt: "10px",
              fontFamily: SERIF,
              fontSize: 26,
              lineHeight: "34px",
              color: valueColor,
            }}
          >
            {value}
          </Typography>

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
      </CardContent>
    </Card>
  );
}

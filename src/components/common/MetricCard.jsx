import { Box, Card, CardContent, Typography } from "@mui/material";

export default function MetricCard({
  label,
  value,
  icon: Icon,
  img: Img,
  accent = "#efbd73",
  iconBg = "#efbd73",
  trend,
}) {
  return (
    <Card variant="outlined" className="h-full rounded-lg">
      <CardContent className="flex items-start justify-between gap-3 !p-3 sm:!p-4">
        <Box className="min-w-0">
          <h2 className="font-primary text-sm font-medium text-body_txt">
            {label}
          </h2>
          <h1
            className="font-serif text-sm font-semibold"
            style={{
              color: accent ? accent : "#0a174e",
              fontSize: "28px",
              marginTop: 16,
            }}
          >
            {value}
          </h1>
          {trend && (
            <Typography variant="caption" color="text.secondary">
              {trend}
            </Typography>
          )}
        </Box>
        {Icon && (
          <Box
            className="grid size-8 shrink-0 place-items-center rounded-md text-white"
            sx={{ bgcolor: iconBg }}
          >
            <Icon fontSize="small" />
          </Box>
        )}
        {Img && <img src={Img} height={32} width={32} />}
      </CardContent>
    </Card>
  );
}

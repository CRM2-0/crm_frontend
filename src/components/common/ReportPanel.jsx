import { Box, Paper, Typography } from "@mui/material";

export default function ReportPanel({
  title,
  action,
  children,
  className = "",
  titleOutside = false,
  fillHeight = false,
}) {
  const titleElement = title ? (
    <h1 className="font-bold font-serif text-lg text-section_head">{title}</h1>
  ) : null;

  return (
    <Box className={`min-w-0 ${fillHeight ? "h-full" : ""} ${className}`}>
      {titleOutside && titleElement}
      <Paper
        variant="outlined"
        className={`min-w-0 rounded-lg border-slate-200 bg-white p-2.5 ${fillHeight ? "h-[calc(100%-24px)] flex flex-col" : titleOutside ? "" : "sm:p-4"}`}
      >
        {!titleOutside && (title || action) && (
          <Box className="mb-3 flex items-center justify-between gap-2">
            {titleElement}
            {action}
          </Box>
        )}
        {titleOutside && action && (
          <Box className="mb-2 flex justify-end">{action}</Box>
        )}
        {children}
      </Paper>
    </Box>
  );
}

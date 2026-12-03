import { Box, Typography } from "@mui/material";

/** Branded loading screen used while the app or a route is being prepared. */
export default function FullScreenLoader({
  label = "Loading your dashboard…",
  contained = false,
}) {
  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={`app-loading-screen${contained ? " app-loading-screen--contained" : ""}`}
    >
      <Box className="app-loading-brand">
        <span aria-hidden="true" className="app-loading-brand__dot" />
        <span>Chit Finance</span>
      </Box>

      <Box className="app-loading-content">
        <Box className="app-loading-coin-stage" aria-hidden="true">
          <span className="app-loading-coin">₹</span>
        </Box>
        <Box
          className="app-loading-progress"
          role="progressbar"
          aria-label={label}
        >
          <span />
        </Box>
        <Typography className="app-loading-label" component="p">
          {label}
        </Typography>
        <Typography className="app-loading-description" component="p">
          Please wait while we prepare your financial overview.
        </Typography>
      </Box>
    </Box>
  );
}

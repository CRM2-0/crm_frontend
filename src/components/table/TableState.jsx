import { Box, CircularProgress, Typography } from "@mui/material";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

const stateContent = {
  loading: {
    title: "Loading records…",
    description: "Please wait while we fetch the latest information.",
    icon: null,
  },
  error: {
    title: "Something went wrong!",
    description: "We couldn't load the data. Please try again.",
    icon: WarningAmberRoundedIcon,
  },
  "no-results": {
    title: "No Results Found",
    description: "We couldn't find any records matching your search or selected filters. Try adjusting your filters.",
    icon: SearchOffRoundedIcon,
  },
  "no-data": {
    title: "No Data Available",
    description: "There are no records available here yet. New records will appear once they are added.",
    icon: Inventory2OutlinedIcon,
  },
};

/** Compact, accessible feedback state designed to fit inside a table body. */
export default function TableState({ variant = "no-data", description }) {
  const state = stateContent[variant] ?? stateContent["no-data"];
  const StateIcon = state.icon;

  return (
    <Box
      className="table-state"
      role={variant === "error" ? "alert" : "status"}
      aria-live={variant === "loading" ? "polite" : undefined}
      aria-busy={variant === "loading" ? "true" : undefined}
    >
      <Box className="table-state__illustration" aria-hidden="true">
        <CloudRoundedIcon className="table-state__cloud" />
        {variant === "loading" ? (
          <CircularProgress className="table-state__spinner" size={24} />
        ) : (
          StateIcon && <StateIcon className="table-state__icon" />
        )}
      </Box>
      <Typography className="table-state__title" component="p">
        {state.title}
      </Typography>
      <Typography className="table-state__description" component="p">
        {description || state.description}
      </Typography>
    </Box>
  );
}

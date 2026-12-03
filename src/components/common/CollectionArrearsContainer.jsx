import React, { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { CollectionArrearsCard } from "../common/BarChart";
import { fetchCollectionArrears } from "./mockApi";

// Defined once, outside the component, so the card always gets the same array.
const RANGES = [
  { label: "Last 3 month", months: 3 },
  { label: "Last 5 month", months: 5 },
  { label: "Last 6 month", months: 6 },
  { label: "Last 12 month", months: 12 },
];

const DEFAULT_RANGE = "Last 5 month";
// fetch the largest range once; the card keeps the latest N months of it
const MAX_MONTHS = Math.max(...RANGES.map((r) => r.months));

export default function CollectionArrearsContainer() {
  const [months, setMonths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchCollectionArrears({ months: MAX_MONTHS, signal: controller.signal })
      .then((res) => {
        if (controller.signal.aborted) return;
        setMonths(res.data.months);
        setLoading(false);
      })
      .catch((err) => {
        if (err?.name === "AbortError" || controller.signal.aborted) return;
        setError(err.message || "Something went wrong.");
        setLoading(false);
      });

    return () => controller.abort();
  }, [retryKey]);

  if (loading) {
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography sx={{ color: "#3a3d4f" }}>Loading…</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ py: 8, textAlign: "center" }}>
        <Typography sx={{ color: "#b3261e", mb: 1.5 }}>{error}</Typography>
        <Button variant="outlined" onClick={() => setRetryKey((k) => k + 1)}>
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <CollectionArrearsCard
      months={months}
      ranges={RANGES}
      defaultRange={DEFAULT_RANGE}
    />
  );
}

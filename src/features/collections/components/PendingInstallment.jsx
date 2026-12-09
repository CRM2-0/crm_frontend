import { Box, Typography } from "@mui/material";
import shorten from "../../../services/Helpers";

export default function InstallmentCard({ customer }) {
  return (
    <Box
      sx={{
        border: "1px solid #C62828",
        borderRadius: "10px",
        overflow: "hidden",
        backgroundColor: "#FCE8E8",
        boxShadow: "0px 2px 8px 0px rgba(0, 0, 0, 0.06)",
      }}
      className="min-w-72"
    >
      {/* Customer Name */}
      <Box
        sx={{
          minHeight: 32,
          backgroundColor: "#C62828",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "12px",
        }}
      >
        <Typography
          sx={{
            color: "#fff",
            fontSize: 14,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          {shorten(customer.name, 20)} - {customer.chitId}
        </Typography>
      </Box>

      <Box
        sx={{
          p: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        {/* Scheme ID */}
        <Box
          sx={{
            width: "85%",
            border: "1px solid #C62828",
            borderRadius: "6px",
            p: 1,
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: "#C62828", fontSize: 14, fontWeight: 500 }}>
            {customer.schemeId}
          </Typography>
        </Box>

        {/* Installments and Amount */}
        <Box sx={{ width: "100%", display: "flex", gap: 1 }}>
          <Box
            sx={{
              flex: 1,
              border: "1px solid #C62828",
              borderRadius: "6px",
              p: 1,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{ color: "#C62828", fontSize: 14, fontWeight: 500 }}
            >
              Installments - {customer.longInstallments}
            </Typography>
          </Box>

          <Box
            sx={{
              border: "1px solid #C62828",
              borderRadius: "6px",
              p: 1,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{ color: "#C62828", fontSize: 14, fontWeight: 500 }}
            >
              ₹{customer.longPending}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

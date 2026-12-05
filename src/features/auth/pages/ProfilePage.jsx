import { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Grid2,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import PageHeader from "@/components/common/PageHeader";
import MetricCard from "@/components/common/MetricCard"; // the updated MetricCard (valueColor / iconBg props)
import profile from "../../../assets/images/person.png"; // placeholder profile photo

// Same serif font you used in MetricCard
const SERIF = '"Source Serif 4", "Lora", Georgia, serif';

const NAVY = "#00094a";
const TAN = "#ecc07f";
const BORDER = "#e8eaf0";

const employee = {
  name: "Anitha Selvan",
  id: "EMP001",
  code: "CAN001",
  department: "Management",
  email: "anitha@example.com",
  joining: "29 Oct 2000",
  branch: "Chennai",
  contact: "98765 43210",
  photo: profile, // put the profile photo URL here
};

const details = [
  ["Name", employee.name],
  ["Employee ID", employee.id],
  ["Employee code", employee.code],
  ["Department", employee.department],
  ["Email address", employee.email],
  ["Joining date", employee.joining],
  ["Branch", employee.branch],
  ["Contact no", employee.contact],
];

const sectionTitle = {
  fontFamily: SERIF,
  fontSize: 15,
  fontWeight: 700,
  color: NAVY,
};

const fieldLabel = {
  fontSize: 12,
  fontWeight: 500,
  color: "#6b7280",
  mb: "10px",
};

// light lavender filled input, no outline
const inputSx = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "#eef0fa",
    borderRadius: "4px",
    height: 34,
    fontSize: 13,
    "& fieldset": { border: "none" },
  },
  "& .MuiOutlinedInput-input": { py: 0, px: "12px", height: "100%" },
};

export default function ProfilePage() {
  const [notice, setNotice] = useState("");
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const submit = (event) => {
    event.preventDefault();
    if (
      !passwords.current ||
      passwords.next.length < 12 ||
      passwords.next !== passwords.confirm
    ) {
      setNotice(
        "Enter your current password and a matching new password with at least 12 characters.",
      );
      return;
    }
    setNotice(
      "Password settings API is not configured yet. Your password was not changed.",
    );
  };

  const passwordFields = [
    ["current", "Old password"],
    ["next", "New password"],
    ["confirm", "Retype password"],
  ];

  return (
    <>
      {/* Header with back arrow */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <IconButton
          aria-label="Go back"
          onClick={() => window.history.back()}
          sx={{ color: NAVY, ml: -1, mt: -1.7 }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <PageHeader title="Canvasser Profile" showHeaderActions />
        </Box>
      </Box>

      {/* Metric cards */}
      <Grid2 container spacing={3} sx={{ mb: "36px" }}>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Application Count"
            value="112"
            icon={CalendarTodayOutlinedIcon}
            valueColor="#00094a"
          />
        </Grid2>

        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Collection Amount"
            value="₹20L"
            icon={CurrencyRupeeOutlinedIcon}
            valueColor="#198754"
          />
        </Grid2>

        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Basic Collection Amount"
            value="₹20.5L"
            icon={CurrencyRupeeOutlinedIcon}
            valueColor="#e53935"
          />
        </Grid2>

        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Canvasser Share"
            value="13000"
            icon={CurrencyRupeeOutlinedIcon}
            valueColor="#00094a"
          />
        </Grid2>
      </Grid2>

      {/* Employee details + account settings (narrower, centred block) */}
      <Box 
      className="w-[1195px] h-[765px]"
      sx={{ maxWidth: 851, mx: "auto" }}
      >
        <h2
          className="font-serif text-lg font-bold text-primary"
          // sx={{ ...sectionTitle, mb: "14px" }}
        >
          Employee Details
        </h2>

        <Box
          sx={{
            bgcolor: "#fff",
            border: `1px solid ${BORDER}`,
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(16, 24, 40, 0.06)",
            p: { xs: 2, sm: "20px 36px 28px" },
          }}
        >
          {/* Photo */}
          <Avatar
            src={employee.photo || undefined}
            alt={employee.name}
            sx={{
              width: 90,
              height: 90,
              // bgcolor: NAVY,
              fontSize: 28,
              mb: "28px",
            }}
          >
            {employee.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </Avatar>

          {/* Navy details panel + file card */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "stretch" },
              gap: { xs: 2, md: "34px" },
              mb: "34px",
            }}
          >
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                bgcolor: NAVY,
                borderRadius: "6px",
                px: { xs: 2, sm: "26px" },
                py: "24px",
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, 1fr)",
                  sm: "1.5fr 1.05fr 1fr 1.1fr",
                },
                columnGap: "12px",
                rowGap: "22px",
                boxShadow: "0 2px 6px rgba(0, 9, 74, 0.25)",
              }}
            >
              {details.map(([label, value]) => (
                <Box key={label} sx={{ minWidth: 0 }}>
                  <h2 className="font-primary font-semibold text-xs text-secondary">
                    {label}
                  </h2>
                  <h2 className="font-primary font-semibold text-sm text-white">
                    {value}
                  </h2>
                </Box>
              ))}
            </Box>

            {/* File card */}
            <Box
              sx={{
                // width: { xs: "100%", md: 190 },
                flexShrink: 0,
                boxSizing: "border-box",
                border: `1px solid ${BORDER}`,
                borderRadius: "6px",
                bgcolor: "#fff",
                p: "14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
                boxShadow: "0 1px 3px rgba(16, 24, 40, 0.06)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  bgcolor: "#f1f2f6",
                  borderRadius: "6px",
                  p: "10px",
                }}
              >
                <PictureAsPdfOutlinedIcon sx={{ fontSize: 22, color: NAVY }} />
                <Box sx={{ minWidth: 0 }}>
                  <h2
                    // noWrap
                    // sx={{ fontSize: 11, fontWeight: 600, color: "#1f2937" }}
                    className="font-primary font-semibold text-sm text-body_txt"
                  >
                    Canvasser details.pdf
                  </h2>
                  <Typography sx={{ fontSize: 9.5, color: "#6b7280" }}>
                    245 KB
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  className="font-primary font-semibold text-xs text-body_txt 
                  inline-flex items-center justify-center gap-2
                  w-[96.87px] h-[34.87px]
                  px-5 gap-2
                  rounded-md border border-[#d9deea]
                  bg-white
                  font-primary text-sm font-semibold text-[#374151]
                  hover:bg-gray-50 hover:border-[#bfc6d4]"
                >
                  <VisibilityOutlinedIcon className="!text-[18px] text-[#6b7280]" />
                  View
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2
                  w-[103.87px] h-[28.87px]
                  px-3 mt-0.5
                  rounded-md
                  bg-[#efbd73]
                  font-primary text-xs font-semibold text-body_txt
                  hover:bg-[#e3b46c] transition-colors"
                >
                  <FileDownloadOutlinedIcon className="!text-[18px]" />
                  Download
                </button>
              </Box>
            </Box>
          </Box>

          {/* Account settings */}
          <h2
            style={{
              ...sectionTitle,
              mb: "14px",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            Account Settings
          </h2>

          {notice && (
            <Alert
              severity={
                notice.startsWith("Password settings") ? "info" : "warning"
              }
              sx={{ mb: 2 }}
            >
              {notice}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={submit}
            sx={{
              border: `1px solid ${BORDER}`,
              borderRadius: "8px",
              p: { xs: 2, sm: "26px 24px 28px" },
            }}
          >
            <Grid2 container spacing="26px" rowSpacing="22px">
              {passwordFields.map(([key, label]) => (
                <Grid2 key={key} size={{ xs: 12, md: 4 }}>
                  <Typography sx={fieldLabel}>{label}</Typography>
                  <TextField
                    fullWidth
                    hiddenLabel
                    type="password"
                    autoComplete={
                      key === "current" ? "current-password" : "new-password"
                    }
                    value={passwords[key]}
                    onChange={(e) =>
                      setPasswords((current) => ({
                        ...current,
                        [key]: e.target.value,
                      }))
                    }
                    sx={inputSx}
                  />
                </Grid2>
              ))}

              <Grid2 size={{ xs: 12, md: 4 }}>
                <Typography sx={fieldLabel}>Change mobile no</Typography>
                <TextField
                  fullWidth
                  hiddenLabel
                  autoComplete="tel"
                  sx={inputSx}
                />
              </Grid2>
              <Grid2 size={{ xs: 12, md: 4 }}>
                <Typography sx={fieldLabel}>Change email id</Typography>
                <TextField
                  fullWidth
                  hiddenLabel
                  autoComplete="email"
                  sx={inputSx}
                />
              </Grid2>

              {/* Update / Cancel box */}
              <Grid2 size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    border: `1px solid ${BORDER}`,
                    borderRadius: "6px",
                    px: "14px",
                    py: "10px",
                    boxShadow: "0 1px 3px rgba(16, 24, 40, 0.06)",
                  }}
                >
                  <Button
                    type="submit"
                    variant="contained"
                    disableElevation
                    sx={{
                      flex: 1,
                      textTransform: "none",
                      fontSize: 12,
                      fontWeight: 600,
                      bgcolor: NAVY,
                      color: "#fff",
                      borderRadius: "4px",
                      py: "5px",
                      "&:hover": { bgcolor: "#0a174e" },
                    }}
                  >
                    Update
                  </Button>
                  <Button
                    type="reset"
                    variant="contained"
                    disableElevation
                    onClick={() => {
                      setPasswords({ current: "", next: "", confirm: "" });
                      setNotice("");
                    }}
                    sx={{
                      flex: 1,
                      textTransform: "none",
                      fontSize: 12,
                      fontWeight: 600,
                      bgcolor: TAN,
                      color: "#3b2a0b",
                      borderRadius: "4px",
                      py: "5px",
                      "&:hover": { bgcolor: "#e3b46c" },
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Grid2>
            </Grid2>
          </Box>
        </Box>
      </Box>
    </>
  );
}

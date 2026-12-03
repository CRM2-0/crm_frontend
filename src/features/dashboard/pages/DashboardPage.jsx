import {
  Grid2,
  Stack,
  Typography,
  LinearProgress,
  Button,
} from "@mui/material";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import PendingActionsOutlinedIcon from "@mui/icons-material/PendingActionsOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import PageHeader from "@/components/common/PageHeader";
import MetricCard from "@/components/common/MetricCard";
import ReportPanel from "@/components/common/ReportPanel";
import {
  CollectionArrearsCard,
  HorizontalBars,
  PerformanceBars,
} from "@/components/common/BarChart";

const monthly = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((label, i) => ({
  label,
  value: [58, 83, 67, 91, 72, 88][i],
  compare: [37, 49, 45, 61, 55, 64][i],
}));
const branches = [
  "Chennai",
  "Salem",
  "Trichy",
  "Madurai",
  "Coimbatore",
  "Vellore",
].map((label, i) => ({ label, value: [48, 41, 37, 32, 28, 23][i] }));

// ── Collection and arrears ─────────────────────────────────────
// All months, OLDEST -> NEWEST. The "Last N month" filter shows the latest N.
// Replace with your API data later (values in lakhs).
const collectionMonths = [
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
].map((label) => ({ label, arrear: 4, collection: 2 }));

// Donut totals for each filter option (sample values, in lakhs)
const rangeTotals = {
  3: { arrear: 6, collection: 1.5 },
  5: { arrear: 10, collection: 2.5 },
  6: { arrear: 12, collection: 3 },
  12: { arrear: 24, collection: 6 },
};

const collectionSegments = (range) => {
  const totals = rangeTotals[range?.months] ?? rangeTotals[5];
  return [
    { label: "Arrear", value: totals.arrear, color: "#00094a" },
    {
      label: "Collection",
      callout: "collection",
      value: totals.collection,
      color: "#ecc07f",
    },
  ];
};

const employees = [
  "A. Arun",
  "S. Devi",
  "K. Suresh",
  "R. Kumar",
  "M. Selvan",
  "P. Banu",
].map((label, i) => ({
  label,
  value: [90, 83, 77, 72, 65, 59][i],
  compare: [54, 49, 45, 42, 38, 35][i],
}));

const renewals = [
  ["Customer summary", "48,712"],
  ["Chits near maturity", "8,712"],
  ["Completed", "4,712"],
  ["Best customers", "30,000"],
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Overview" showHeaderActions />

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        className="mb-4"
      >
        <Typography variant="caption" color="text.secondary">
          Good morning, Admin · Performance overview
        </Typography>
        <Button size="small" variant="outlined">
          November 2026⌄
        </Button>
      </Stack>
      <Grid2 container spacing={1.5}>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total Active Customers"
            value="48,712"
            icon={PeopleAltOutlinedIcon}
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total Collection"
            value="₹80L"
            icon={PaymentsOutlinedIcon}
            accent="#efbd73"
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total Pending Dues"
            value="₹90.5L"
            icon={PendingActionsOutlinedIcon}
            accent="#d85757"
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Active Chits"
            value="213"
            icon={GroupsOutlinedIcon}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, lg: 7 }}>
          <ReportPanel
            title="Sales performance"
            action={
              <Typography variant="caption" color="text.secondary">
                ● Target　● Achievements
              </Typography>
            }
          >
            <PerformanceBars items={monthly} />
          </ReportPanel>
        </Grid2>

        <Grid2 size={{ xs: 12, lg: 5 }}>
          <ReportPanel title="Collection and arrears">
            <CollectionArrearsCard
              bare
              months={collectionMonths}
              ranges={[
                { label: "Last 3 month", months: 3 },
                { label: "Last 5 month", months: 5 },
                { label: "Last 6 month", months: 6 },
                { label: "Last 12 month", months: 12 },
              ]}
              defaultRange="Last 5 month"
              segments={collectionSegments}
              // Matches the design's arc sizes. REMOVE this line when you use
              // real data, so the ring is drawn to scale.
              drawShares={[56, 44]}
              onRangeChange={(range) => {
                // fetch data for range.months here if it comes from an API
              }}
            />
          </ReportPanel>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 5 }}>
          <ReportPanel title="Branch performance">
            <HorizontalBars items={branches} />
          </ReportPanel>
        </Grid2>

        <Grid2 size={{ xs: 12, md: 7 }}>
          <ReportPanel title="Employee performance">
            <PerformanceBars items={employees} height={150} />
          </ReportPanel>
        </Grid2>

        <Grid2 size={12}>
          <ReportPanel
            title="Renewal opportunities"
            action={
              <Typography variant="caption" color="text.secondary">
                Next 30 days
              </Typography>
            }
          >
            <LinearProgress
              variant="determinate"
              value={78}
              sx={{
                height: 9,
                borderRadius: 8,
                bgcolor: "#e7ebf2",
                "& .MuiLinearProgress-bar": { bgcolor: "#0a174e" },
              }}
            />
            <Grid2 container spacing={1} className="mt-3">
              {renewals.map(([label, value]) => (
                <Grid2 key={label} size={{ xs: 6, sm: 3 }}>
                  <div className="rounded-md border border-amber-100 p-2">
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {value}
                    </Typography>
                  </div>
                </Grid2>
              ))}
            </Grid2>
          </ReportPanel>
        </Grid2>
      </Grid2>
    </>
  );
}

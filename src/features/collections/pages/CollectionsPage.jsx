import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Grid2,
  InputBase,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import PageHeader from "@/components/common/PageHeader";
import MetricCard from "@/components/common/MetricCard";
import ReportPanel from "@/components/common/ReportPanel";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import BranchArrearsChart from "../components/BranchArrearsChart";
import CollectionsFilters, {
  emptyCollectionFilters,
} from "../components/CollectionsFilters";
import SearchComponent from "../../../components/common/SearchComponent";
import shorten from "../../../services/Helpers";
import userIcon from "../../../assets/icons/userIcon.svg";
import arrowRight from "../../../assets/icons/fullArrowRight.svg";
import InstallmentCard from "../components/PendingInstallment";
import { Link } from "react-router-dom";

export const dueCustomers = [
  {
    name: "S. SumathiSumathiSumathiSumathiSumathiSumathiSumathi",
    branch: "Chennai",
    chitId: "MFC-01",
    schemeId: "MC50K/2025/0002",
    canvasser: "S. Devi",
    dueDate: "2026-12-05",
    currentDue: 8000,
    nextDue: 8000,
    arrearsDue: 40000,
    longInstallments: 2,
    longPending: 80000,
    followUp: "Today 10:30am · Visit",
    status: "Prize",
  },
  {
    name: "R. Devi",
    branch: "Salem",
    chitId: "MC1L/2026/0003",
    schemeId: "MC50K/2025/0002",
    canvasser: "M. Selvan",
    dueDate: "2026-12-11",
    currentDue: 8000,
    nextDue: 8000,
    arrearsDue: 28000,
    longInstallments: 1,
    longPending: 28000,
    followUp: "12 Dec 1:30pm · Call",
    status: "Prize",
  },
  {
    name: "V. Kumar",
    branch: "Trichy",
    chitId: "MFC-08",
    schemeId: "MC50K/2025/0002",
    canvasser: "S. Devi",
    dueDate: "2026-12-12",
    currentDue: 11000,
    nextDue: 11000,
    arrearsDue: 12000,
    longInstallments: 0,
    longPending: 0,
    followUp: "13 Dec 11:00am · Visit",
    status: "Non Prize",
  },
  {
    name: "J. Anand",
    branch: "Madurai",
    chitId: "MFC-15",
    schemeId: "MC50K/2025/0002",
    canvasser: "A. Arun",
    dueDate: "2026-12-14",
    currentDue: 8500,
    nextDue: 8500,
    arrearsDue: 36000,
    longInstallments: 2,
    longPending: 72000,
    followUp: "14 Dec 3:00pm · Call",
    status: "Complete",
  },
  {
    name: "L. Kamala",
    branch: "Chennai",
    chitId: "MFC-21",
    schemeId: "MC50K/2025/0002",
    canvasser: "S. Devi",
    dueDate: "2026-12-15",
    currentDue: 9500,
    nextDue: 9500,
    arrearsDue: 22000,
    longInstallments: 1,
    longPending: 22000,
    followUp: "15 Dec 10:00am · Visit",
    status: "Prize",
  },
  {
    name: "T. Prakash",
    branch: "Salem",
    chitId: "MFC-22",
    schemeId: "MC50K/2025/0002",
    canvasser: "A. Arun",
    dueDate: "2026-12-16",
    currentDue: 8500,
    nextDue: 8500,
    arrearsDue: 30000,
    longInstallments: 1,
    longPending: 30000,
    followUp: "16 Dec 11:30am · Call",
    status: "Non Prize",
  },
];
const arrears = [
  { id: 1, label: "Chennai", value: 20 },
  { id: 2, label: "Salem", value: 55 },
  { id: 3, label: "Trichy", value: 32 },
  { id: 4, label: "Madurai", value: 25 },
  { id: 5, label: "Chennai", value: 71 },
  { id: 6, label: "Salem", value: 15 },
  { id: 7, label: "Trichy", value: 3.5 },
  { id: 8, label: "Madurai", value: 65 },
  { id: 4, label: "Madurai", value: 20 },
  { id: 5, label: "Chennai", value: 15 },
  { id: 6, label: "Salem", value: 5 },
  { id: 7, label: "Trichy", value: 90 },
  { id: 8, label: "Madurai", value: 1.5 },
];

const staffCollections = [
  {
    name: "S. Sumathi",
    branch: "Chennai",
    chitId: "MFC-01",
    canvasser: "S. Devi",
    dueDate: "2026-12-05",
    collected: 300000,
    arrears: 600000,
    progress: 50,
  },
  {
    name: "A. Arun",
    branch: "Salem",
    chitId: "MC1L/2026/0001",
    canvasser: "A. Arun",
    dueDate: "2026-12-06",
    collected: 420000,
    arrears: 280000,
    progress: 60,
  },
  {
    name: "K. Devi",
    branch: "Trichy",
    chitId: "MFC-04",
    canvasser: "M. Selvan",
    dueDate: "2026-12-08",
    collected: 250000,
    arrears: 500000,
    progress: 33,
  },
  {
    name: "R. Kumar",
    branch: "Madurai",
    chitId: "MC1L/2026/0002",
    canvasser: "S. Devi",
    dueDate: "2026-12-09",
    collected: 350000,
    arrears: 300000,
    progress: 54,
  },
  {
    name: "M. Selvan",
    branch: "Chennai",
    chitId: "MFC-12",
    canvasser: "A. Arun",
    dueDate: "2026-12-10",
    collected: 180000,
    arrears: 240000,
    progress: 43,
  },
  {
    name: "R. Kumar",
    branch: "Madurai",
    chitId: "MC1L/2026/0002",
    canvasser: "S. Devi",
    dueDate: "2026-12-09",
    collected: 350000,
    arrears: 300000,
    progress: 54,
  },
  {
    name: "M. Selvan",
    branch: "Chennai",
    chitId: "MFC-12",
    canvasser: "A. Arun",
    dueDate: "2026-12-10",
    collected: 180000,
    arrears: 240000,
    progress: 43,
  },
  {
    name: "P. Banu",
    branch: "Salem",
    chitId: "MC1L/2026/0003",
    canvasser: "M. Selvan",
    dueDate: "2026-12-11",
    collected: 290000,
    arrears: 410000,
    progress: 41,
  },
  {
    name: "S. Sumathi",
    branch: "Trichy",
    chitId: "MFC-18",
    canvasser: "A. Arun",
    dueDate: "2026-12-12",
    collected: 300000,
    arrears: 600000,
    progress: 30,
  },
];

const lists = [
  { label: "Chennai", value: 32 },
  { label: "Salem", value: 27 },
  { label: "Trichy", value: 24 },
];

const matchesFilters = (record, filters) =>
  (!filters.chit_id || record.chitId === filters.chit_id) &&
  (!filters.branch || record.branch === filters.branch) &&
  (!filters.canvasser || record.canvasser === filters.canvasser) &&
  (!filters.dateFrom || record.dueDate >= filters.dateFrom) &&
  (!filters.dateTo || record.dueDate <= filters.dateTo);

const formatAmount = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export default function CollectionsPage() {
  const [dueTab, setDueTab] = useState(0);
  const [filters, setFilters] = useState(emptyCollectionFilters);
  const [staffSearch, setStaffSearch] = useState("");
  const filterOptions = useMemo(
    () => ({
      branches: [...new Set(dueCustomers.map((record) => record.branch))],
      chitIds: [...new Set(dueCustomers.map((record) => record.chitId))],
      canvassers: [...new Set(dueCustomers.map((record) => record.canvasser))],
      lists: [...new Set(dueCustomers.map((record) => record.status))],
    }),
    [],
  );
  const filteredCustomers = useMemo(
    () => dueCustomers.filter((record) => matchesFilters(record, filters)),
    [filters],
  );
  const filteredStaff = useMemo(
    () =>
      staffCollections.filter(
        (record) =>
          matchesFilters(record, filters) &&
          `${record.name} ${record.canvasser} ${record.branch} ${record.chitId}`
            .toLowerCase()
            .includes(staffSearch.trim().toLowerCase()),
      ),
    [filters, staffSearch],
  );
  const filteredBranchArrears = useMemo(
    () =>
      arrears.filter(
        (item) => !filters.branch || item.label === filters.branch,
      ),
    [filters.branch],
  );
  const visibleDueCustomers = filteredCustomers.filter((customer) => {
    if (dueTab === 0) return customer.currentDue > 0;
    if (dueTab === 1) return customer.nextDue > 0;
    return customer.arrearsDue > 0;
  });
  return (
    <>
      <PageHeader title="Collection & Arrears" showHeaderActions />
      <Grid2 container spacing={1.5} className="mb-4">
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total pending amounts"
            value="₹48L"
            icon={CurrencyRupeeOutlinedIcon}
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total current due"
            value="₹26.7L"
            icon={CurrencyRupeeOutlinedIcon}
            accent={"#00094a"}
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total next due"
            value="₹26.7L"
            icon={CurrencyRupeeOutlinedIcon}
            accent={"#00094a"}
          />
        </Grid2>
        <Grid2 size={{ xs: 6, md: 3 }}>
          <MetricCard
            label="Total long pending"
            value="₹13.5L"
            accent="#d95252"
            icon={CurrencyRupeeOutlinedIcon}
          />
        </Grid2>
      </Grid2>
      <CollectionsFilters
        filters={filters}
        onChange={setFilters}
        branches={filterOptions.branches}
        chitIds={filterOptions.chitIds}
        canvassers={filterOptions.canvassers}
        lists={filterOptions.lists}
      />
      <Grid2 container spacing={1.5} alignItems="stretch">
        <Grid2 size={{ xs: 12, md: 5 }} sx={{ display: "flex" }}>
          <ReportPanel
            title="Customers due today & upcoming"
            titleOutside
            fillHeight
          >
            <Tabs
              value={dueTab}
              onChange={(_, value) => setDueTab(value)}
              variant="fullWidth"
              sx={{
                mb: 1.25,
                minHeight: 34,
                borderBottom: "1.5px solid #E3E6EC",
                "& .MuiTab-root": {
                  minHeight: 34,
                  px: 1,
                  py: 0.5,
                  color: "#000a49",
                  fontSize: 14,
                  fontWeight: 500,
                  textTransform: "none",
                },
                "& .MuiTabs-indicator": { height: 1.5, bgcolor: "#EDC27F" },
              }}
            >
              <Tab label="Current dues" />
              <Tab label="Next dues" />
              <Tab label="Arrear dues" />
            </Tabs>
            <Grid2
              container
              spacing={1}
              sx={{ flexGrow: 1, alignContent: "start" }}
            >
              {visibleDueCustomers.slice(0, 10).map((customer, i) => {
                const amount =
                  dueTab === 0
                    ? customer.currentDue
                    : dueTab === 1
                      ? customer.nextDue
                      : customer.arrearsDue;
                return (
                  <Grid2
                    key={`${customer.name}-${customer.chitId}`}
                    size={{ xs: 6 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        minHeight: 78,
                        alignItems: "center",
                        fontSize: "14px",
                        fontWeight: 500,
                        color: "#343A46",
                        gap: 1,
                        border: "1.5px solid #E3E6EC",
                        borderRadius: "9px",
                        bgcolor: "#fff",
                        p: 1,
                        boxShadow: "0px 2px 8px 0px rgba(0, 0, 0, 0.06)",
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          flexShrink: 0,
                          bgcolor: [
                            "#59b6bb",
                            "#c56563",
                            "#c56563",
                            "#59b6bb",
                            "#685dc2",
                            "#685dc2",
                            "#bd5eaa",
                            "#b6b950",
                            "#b6b950",
                            "#bd5eaa",
                          ][i % 10],
                        }}
                      >
                        {customer.name[0]}
                      </Avatar>
                      <Box className="min-w-0">
                        <Typography
                          sx={{
                            color: "#343A46",
                            fontSize: 14,
                            fontWeight: 500,
                          }}
                          noWrap
                        >
                          {customer.name}
                        </Typography>
                        <Typography
                          sx={{
                            display: "block",
                            color: "#343A46",
                            fontSize: 14,
                            fontWeight: 500,
                          }}
                          noWrap
                        >
                          {customer.branch} · {customer.chitId}
                        </Typography>
                        <Typography
                          sx={{
                            display: "block",
                            color: "#343A46",
                            fontSize: 14,
                            fontWeight: 500,
                          }}
                          noWrap
                        >
                          {customer.schemeId}
                        </Typography>
                        <Typography
                          sx={{
                            color: "#343A46",
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          {formatAmount(amount)}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid2>
                );
              })}
              {visibleDueCustomers.length === 0 && (
                <Grid2 size={12}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="p-3 text-center"
                  >
                    No dues match the selected filters.
                  </Typography>
                </Grid2>
              )}
            </Grid2>
            <Box className="mt-auto flex justify-center pt-3">
              <Button
                component={Link}
                to={`/collections/view-all/dues?tab=${dueTab}`}
                size="small"
                variant="contained"
                endIcon={
                  <Box component="span" sx={{ fontSize: 14, lineHeight: 1 }}>
                    →
                  </Box>
                }
                sx={{
                  minHeight: 30,
                  px: 2,
                  borderRadius: "6px",
                  bgcolor: "#000A49",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 500,
                  textTransform: "none",
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#000A49", boxShadow: "none" },
                }}
              >
                View all dues
              </Button>
            </Box>
          </ReportPanel>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 7 }}>
          <Box className="flex h-full flex-col gap-3">
            <ReportPanel
              title="Staff collected vs arrears"
              titleOutside
              action={
                <>
                  <SearchComponent width="240px" height="32px" />
                </>
              }
            >
              <div className="max-h-[280px] overflow-auto overscroll-contain">
                <table className="w-full min-w-[520px] table-fixed text-left  border-separate [border-spacing:0_8px]">
                  <thead>
                    <tr className="text-[#000a49]">
                      <th className="sticky top-0 z-10 bg-white px-2 py-1.5 text-sm text-primary font primary font-semibold">
                        S.no
                      </th>
                      <th className="sticky top-0 z-10 bg-white px-2 py-1.5 text-sm text-primary font primary font-semibold">
                        Canvasser
                      </th>
                      <th className="sticky top-0 z-10 bg-white px-2 py-1.5 text-sm text-primary font primary font-semibold">
                        Collected
                      </th>
                      <th className="sticky top-0 z-10 bg-white px-2 py-1.5 text-sm text-primary font primary font-semibold">
                        Arrears
                      </th>
                      <th className="sticky top-0 z-10 bg-white px-2 py-1.5 text-sm text-primary font primary font-semibold">
                        Progress
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-body_txt font-medium">
                    {filteredStaff.map((record, i) => (
                      <tr
                        key={`${record.name}-${record.chitId}`}
                        className="odd:bg-white even:bg-card_bg
        [&:nth-child(odd)>td]:border-y-[1.5px]
        [&:nth-child(odd)>td]:border-border
        [&:nth-child(odd)>td:first-child]:border-l-[1.5px]
        [&:nth-child(odd)>td:last-child]:border-r-[1.5px]
        [&>td:first-child]:rounded-l-[4px]
        [&>td:last-child]:rounded-r-[4px]"
                      >
                        <td className="px-2 py-2 font-bold">{i + 1}</td>
                        <td className="px-2 py-2">{record.canvasser}</td>
                        <td className="px-2 py-2">
                          {Number(record.collected).toLocaleString("en-IN")}
                        </td>
                        <td className="px-2 py-2">
                          {Number(record.arrears).toLocaleString("en-IN")}
                        </td>
                        <td className="px-2 py-2">
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.6}
                          >
                            <Box className="h-1.5 w-24 overflow-hidden rounded bg-progress_bg">
                              <Box
                                className="h-full rounded bg-success"
                                sx={{ width: `${record.progress}%` }}
                              />
                            </Box>
                            <Typography sx={{ color: "#25845A", fontSize: 12 }}>
                              {record.progress}%
                            </Typography>
                          </Stack>
                        </td>
                      </tr>
                    ))}
                    {filteredStaff.length === 0 && (
                      <tr>
                        <td
                          className="p-4 text-center text-slate-500"
                          colSpan={5}
                        >
                          No collection records match the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </ReportPanel>
            <ReportPanel title="Branch wise arrears" titleOutside>
              <Box className="max-h-[550px] overflow-auto overscroll-contain">
                <BranchArrearsChart items={filteredBranchArrears} />
              </Box>
            </ReportPanel>
          </Box>
        </Grid2>
        <Grid2 size={12}>
          <ReportPanel title="Unfollow-up" titleOutside>
            <div className="flex flex-col gap-1">
              <Box sx={{ width: "100%" }}>
                <Link
                  to="/collections/view-all/follow-up"
                  className="font-primary text-sm font-medium text-primary cursor-pointer flex gap-0.5 items-center justify-end no-underline"
                >
                  View all{" "}
                  <img
                    src={arrowRight}
                    alt="arrow"
                    className="[filter:brightness(0)_saturate(100%)_invert(7%)_sepia(91%)_saturate(3000%)_hue-rotate(218deg)_brightness(75%)_contrast(120%)]"
                  />
                </Link>
              </Box>
              <Box className="flex gap-2 overflow-x-auto py-1">
                {filteredCustomers.slice(0, 6).map((customer) => (
                  <Box
                    key={customer.name}
                    className="min-w-72 flex items-center justify-between rounded-xl border border-primary bg-card_bg py-[16px] px-[20px] drop-shadow-crm"
                  >
                    <div className="flex flex-col gap-0.5">
                      <h1 className="font-primary font-medium text-sm text-body_txt">
                        {shorten(customer.name, 15)} - {customer.chitId}
                      </h1>
                      <h1 className="font-primary font-medium text-sm text-body_txt">
                        {customer.branch}
                      </h1>
                      <h1 className="font-primary font-medium text-sm text-body_txt">
                        {customer.schemeId}
                      </h1>
                      <h1 className="font-primary font-medium text-sm text-body_txt">
                        {customer.followUp}
                      </h1>
                    </div>
                    <img src={userIcon} alt="user" />
                  </Box>
                ))}
                {filteredCustomers.length === 0 && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="p-3"
                  >
                    No follow-ups match the selected filters.
                  </Typography>
                )}
              </Box>
            </div>
          </ReportPanel>
        </Grid2>
        <Grid2 size={12}>
          <ReportPanel title="Long arrears" titleOutside>
            <div className="flex flex-col gap-1">
              <Box sx={{ width: "100%" }}>
                <Link
                  to="/collections/view-all/long-pending"
                  className="font-primary text-sm font-medium text-primary cursor-pointer flex gap-0.5 items-center justify-end no-underline"
                >
                  View all{" "}
                  <img
                    src={arrowRight}
                    alt="arrow"
                    className="[filter:brightness(0)_saturate(100%)_invert(7%)_sepia(91%)_saturate(3000%)_hue-rotate(218deg)_brightness(75%)_contrast(120%)]"
                  />
                </Link>
              </Box>
              <Grid2 container spacing={1}>
                <Box className="flex gap-2 overflow-x-auto py-1">
                  {filteredCustomers
                    .filter((customer) => customer.longInstallments > 0)
                    .slice(0, 6)
                    .map((customer) => (
                      <>
                        <InstallmentCard customer={customer} />
                      </>
                    ))}

                  {filteredCustomers.filter(
                    (customer) => customer.longInstallments > 0,
                  ).length === 0 && (
                    <Grid2 size={12}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        className="p-3 text-center"
                      >
                        No long arrears match the selected filters.
                      </Typography>
                    </Grid2>
                  )}
                </Box>
              </Grid2>
            </div>
          </ReportPanel>
        </Grid2>
      </Grid2>
    </>
  );
}

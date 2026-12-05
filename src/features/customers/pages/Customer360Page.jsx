import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid2,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import PageHeader from "@/components/common/PageHeader";
import MetricCard from "@/components/common/MetricCard";
import InputComponent from "@/components/form/InputComponent";
import DropDown from "@/components/form/DropDown";
import PageNumberPagination from "@/components/table/PageNumberPagination";
import person from "../../../assets/icons/person_Background.svg";
import prize from "../../../assets/icons/prize_background.svg";
import CustomerFilters from "../components/CustomerFilters";
import { selectCustomerFilters, setFilters } from "../customerSlice";
import { useDispatch, useSelector } from "react-redux";
import ButtonComponent from "../../../components/form/ButtonComponent";
import arrowRight from "../../../assets/icons/fullArrowRight.svg";
import CustomerChitDrawer from "../components/CustomerChitDrawer";
import { customerApi } from "../api/customerApi";
const people = [
  {
    id: 1,
    applicant_id: "APP-2026-0001",
    name: "Arun Kumar",
    branch: "Mayavaram",
    chit: "CH001",
    value: "₹5,00,000",
    duration: "50 Months",
    monthly: "₹10,000",
    due: "12 Dec 2026",
    lot: "L001",
    canvasser: "Suresh",
    status: "Active",
    prize: "Not Prized",
    totalInstallments: 50,
    paidInstallments: 18,
    otherChits: [
      {
        chit_id: "CH003",
        applicant_id: "APP-2026-0001",
        totalInstallments: 50,
        paidInstallments: 18,
        pendingInstallments: 32,
      },
      {
        chit_id: "CH0013",
        applicant_id: "APP-2026-0001",
        totalInstallments: 30,
        paidInstallments: 25,
        pendingInstallments: 5,
      },
    ],
  },
  {
    id: 2,
    applicant_id: "APP-2026-0002",
    name: "Priya Devi",
    branch: "Kumbakonam",
    chit: "CH002",
    value: "₹3,00,000",
    duration: "30 Months",
    monthly: "₹10,000",
    due: "15 Dec 2026",
    lot: "L002",
    canvasser: "Ramesh",
    status: "Active",
    prize: "Prized",
    totalInstallments: 30,
    paidInstallments: 22,
  },
  {
    id: 3,
    applicant_id: "APP-2026-0003",
    name: "Ramesh Babu",
    branch: "Mayavaram",
    chit: "CH003",
    value: "₹2,00,000",
    duration: "20 Months",
    monthly: "₹10,000",
    due: "18 Dec 2026",
    lot: "L003",
    canvasser: "Karthik",
    status: "Active",
    prize: "Not Prized",
    totalInstallments: 20,
    paidInstallments: 12,
  },
  {
    id: 4,
    applicant_id: "APP-2026-0004",
    name: "Lakshmi",
    branch: "Sirkazhi",
    chit: "CH004",
    value: "₹5,00,000",
    duration: "50 Months",
    monthly: "₹10,000",
    due: "20 Dec 2026",
    lot: "L004",
    canvasser: "Vijay",
    status: "In Active",
    prize: "Not Prized",
    totalInstallments: 50,
    paidInstallments: 9,
  },
  {
    id: 5,
    applicant_id: "APP-2026-0005",
    name: "Senthil Kumar",
    branch: "Thanjavur",
    chit: "CH005",
    value: "₹1,00,000",
    duration: "10 Months",
    monthly: "₹10,000",
    due: "22 Dec 2026",
    lot: "L005",
    canvasser: "Suresh",
    status: "Active",
    prize: "Prized",
    totalInstallments: 10,
    paidInstallments: 8,
  },
  {
    id: 6,
    applicant_id: "APP-2026-0006",
    name: "Meena",
    branch: "Mayavaram",
    chit: "CH006",
    value: "₹3,00,000",
    duration: "30 Months",
    monthly: "₹10,000",
    due: "25 Dec 2026",
    lot: "L006",
    canvasser: "Ramesh",
    status: "Active",
    prize: "Not Prized",
    totalInstallments: 30,
    paidInstallments: 15,
  },
  {
    id: 7,
    applicant_id: "APP-2026-0007",
    name: "Vijay Anand",
    branch: "Kumbakonam",
    chit: "CH007",
    value: "₹5,00,000",
    duration: "50 Months",
    monthly: "₹10,000",
    due: "28 Dec 2026",
    lot: "L007",
    canvasser: "Karthik",
    status: "Inactive",
    prize: "Not Prized",
    totalInstallments: 50,
    paidInstallments: 5,
  },
  {
    id: 8,
    applicant_id: "APP-2026-0008",
    name: "Revathi",
    branch: "Sirkazhi",
    chit: "CH008",
    value: "₹2,00,000",
    duration: "20 Months",
    monthly: "₹10,000",
    due: "30 Dec 2026",
    lot: "L008",
    canvasser: "Vijay",
    status: "Active",
    prize: "Prized",
    totalInstallments: 20,
    paidInstallments: 20,
  },
  {
    id: 9,
    applicant_id: "APP-2026-0009",
    name: "Manikandan",
    branch: "Thanjavur",
    chit: "CH009",
    value: "₹3,00,000",
    duration: "30 Months",
    monthly: "₹10,000",
    due: "02 Jan 2027",
    lot: "L009",
    canvasser: "Suresh",
    status: "In Active",
    prize: "Not Prized",
    totalInstallments: 30,
    paidInstallments: 11,
  },
  {
    id: 10,
    applicant_id: "APP-2026-0010",
    name: "Kavitha",
    branch: "Mayavaram",
    chit: "CH010",
    value: "₹1,00,000",
    duration: "10 Months",
    monthly: "₹10,000",
    due: "05 Jan 2027",
    lot: "L010",
    canvasser: "Ramesh",
    status: "Active",
    prize: "Prized",
    totalInstallments: 10,
    paidInstallments: 6,
  },
  {
    id: 11,
    applicant_id: "APP-2026-0011",
    name: "Balaji",
    branch: "Kumbakonam",
    chit: "CH011",
    value: "₹5,00,000",
    duration: "50 Months",
    monthly: "₹10,000",
    due: "08 Jan 2027",
    lot: "L011",
    canvasser: "Karthik",
    status: "Active",
    prize: "Not Prized",
    totalInstallments: 50,
    paidInstallments: 32,
  },
  {
    id: 12,
    applicant_id: "APP-2026-0012",
    name: "Nandhini",
    branch: "Sirkazhi",
    chit: "CH012",
    value: "₹2,00,000",
    duration: "20 Months",
    monthly: "₹10,000",
    due: "10 Jan 2027",
    lot: "L012",
    canvasser: "Vijay",
    status: "Active",
    prize: "Not Prized",
    totalInstallments: 20,
    paidInstallments: 3,
  },
];

export default function Customer360Page() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("");
  const [chitValueRange, setChitValueRange] = useState([0, 10]);
  const filters = useSelector(selectCustomerFilters);
  const [selected, setSelected] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () =>
      people
        .filter((p) => {
          const chitValue =
            Number(String(p.value).replace(/[^\d.]/g, "")) / 100000;

          return (
            (!branch || p.branch === branch) &&
            chitValue >= chitValueRange[0] &&
            chitValue <= chitValueRange[1] &&
            `${p.name} ${p.chit}`.toLowerCase().includes(search.toLowerCase())
          );
        })
        .map((p) => {
          const percentage =
            p.totalInstallments > 0
              ? Math.round((p.paidInstallments / p.totalInstallments) * 100)
              : 0;

          return {
            ...p,
            percentage,
            remainingInstallments: p.totalInstallments - p.paidInstallments,
          };
        }),
    [branch, search, chitValueRange, people],
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / 6));
  const currentPage = Math.min(page, totalPages);

  useEffect(() => {
    if (!selected) return undefined;
    if (!selected.applicant_id) {
      setDetailsLoading(false);
      setDetailsError("This customer is missing an applicant ID.");
      return undefined;
    }

    const controller = new AbortController();
    setCustomerDetails(null);
    setDetailsError("");
    setDetailsLoading(true);

    customerApi
      .detailsByApplicantId(selected.applicant_id, {
        signal: controller.signal,
      })
      .then((response) => {
        const detail = response?.data ?? response;
        const responseApplicantId =
          detail?.applicant_id ??
          detail?.applicantId ??
          detail?.customer?.applicant_id ??
          detail?.customer?.applicantId;
        if (
          responseApplicantId &&
          String(responseApplicantId) !== String(selected.applicant_id)
        ) {
          throw new Error(
            "The detail response belongs to a different applicant.",
          );
        }
        setCustomerDetails(detail);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setDetailsError(error?.message ?? "Unable to load customer details.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setDetailsLoading(false);
      });

    return () => controller.abort();
  }, [selected?.applicant_id]);

  const openCustomerDetails = (customer) => {
    console.log(customer, "customer");
    setCustomerDetails(null);
    setDetailsError("");
    setDetailsLoading(true);
    setSelected(customer);
  };

  const NAME_LIMIT = 15;

  // "SumathiSumathiSumathi" -> "SumathiSumathiS..."
  const shorten = (text, limit = NAME_LIMIT) => {
    const t = String(text ?? "");
    return t.length > limit ? `${t.slice(0, limit).trimEnd()}...` : t;
  };

  return (
    <>
      <PageHeader
        title="Customer 360° View"
        // action={
        //   <Button href="/customer-360/family-chit" variant="outlined">
        //     Family chit
        //   </Button>
        // }
        showHeaderActions
      />
      <Grid2 container spacing={1.5} className="mb-4">
        {[
          ["Total customers", "48,712", person],
          ["Active customers", "48,712", person],
          ["Closed customers", "8,712", person],
          ["Prize win customers", "4,712", prize],
        ].map(([label, value, icon]) => (
          <Grid2 key={label} size={{ xs: 6, md: 3 }}>
            <MetricCard label={label} value={value} img={icon} />
          </Grid2>
        ))}
      </Grid2>
      {/* <Box className="mb-4 flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-white p-3">
        <InputComponent
          size="small"
          label="Search name or chit ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          maxLength={100}
          sx={{ minWidth: 220 }}
        />
        <DropDown
          label="Branch"
          name="branch"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          data={[
            { name: "All branches", value: "" },
            ...[...new Set(people.map((p) => p.branch))].map((value) => ({
              name: value,
              value,
            })),
          ]}
          valueKey="value"
          sx={{ minWidth: 160 }}
        />
        <Button
          onClick={() => {
            setBranch("");
            setSearch("");
            setChitValueRange([0, 10]);
          }}
        >
          Reset filters
        </Button>
      </Box> */}
      <div className="my-8 space-y-3">
        <CustomerFilters
          filters={filters}
          onChange={(next) => {
            dispatch(setFilters(next));
          }}
        />
      </div>
      <Grid2 container spacing={1.5}>
        {filtered
          .slice((currentPage - 1) * 6, currentPage * 6)
          .map((person) => (
            <Grid2 key={person.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Paper
                elevation={0}
                className="rounded-xl border border-border drop-shadow-crm p-3 sm:p-4"
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="start"
                >
                  <Box className="flex items-center gap-2">
                    <Box>
                      <h1 className="font-primary text-body_txt font-bold text-lg">
                        {shorten(person.name)}
                      </h1>
                      <h1 className="font-primary text-grey font-medium text-sm">
                        {person.branch} - {person.chit}
                      </h1>
                    </Box>
                  </Box>
                  <Stack
                    direction={{ xs: "column", xl: "row" }}
                    flexWrap="wrap"
                    justifyContent="flex-end"
                    gap={1}
                  >
                    <Button
                      variant="contained"
                      sx={{
                        backgroundColor: "#000A49",
                        color: "#FFFFFF",
                        fontSize: "12px",
                        fontWeight: 700,
                        height: "22px",
                        minWidth: "48px",
                        padding: "4px 8px",
                        textTransform: "none",
                        borderRadius: "6px",
                      }}
                    >
                      {String(person.prize).toLowerCase().includes("not")
                        ? "Non prize"
                        : "Prize"}
                    </Button>
                    <Button
                      variant="contained"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        backgroundColor:
                          person.status === "Active" ? "#E5F4EC" : "#FCE8E8",
                        color:
                          person.status === "Active" ? "#25845A" : "#C62828",
                        borderRadius: "6px",
                        padding: "4px 8px",
                        fontSize: "12px",
                        height: "22px",
                        fontWeight: 700,
                        textTransform: "none",
                        boxShadow: "none",
                        minWidth: "unset",
                        "&:hover": {
                          backgroundColor:
                            person.status === "Active" ? "#E5F4EC" : "#FCE8E8",
                          boxShadow: "none",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor:
                            person.status === "Active" ? "#25845A" : "#C62828",
                        }}
                      />
                      {person.status}
                    </Button>
                  </Stack>
                </Stack>
                <Box className="flex flex-col gap-2">
                  <Box className="my-3 space-y-1 gap-2">
                    {[
                      ["Chit value", person.value],
                      ["Duration", person.duration],
                      ["Monthly dues", person.monthly],
                      ["Next due date", person.due],
                      ["Lot number", person.lot],
                      ["Canvasser", person.canvasser],
                    ].map(([k, v]) => (
                      <Box key={k} className="flex justify-between gap-3">
                        <h1 className="font-primary text-body_txt font-medium text-sm">
                          {k}
                        </h1>
                        <h1 className="font-primary text-body_txt font-bold text-sm">
                          {v}
                        </h1>
                      </Box>
                    ))}
                  </Box>
                  <Box className="flex justify-between">
                    <h1 className="font-primary text-body_txt font-medium text-sm">
                      {person.paidInstallments}/{person.totalInstallments}{" "}
                      installments completed
                    </h1>
                    <h1 className="font-primary text-success font-bold text-sm">
                      {person.percentage}%
                    </h1>
                  </Box>
                  <Box className="h-1.5 rounded bg-progress_bg">
                    <Box
                      className="h-full  rounded bg-emerald-600"
                      sx={{ width: `${person.percentage}%` }}
                    />
                  </Box>
                  <Button
                    fullWidth
                    size="small"
                    variant="contained"
                    className="mt-3"
                    onClick={() => openCustomerDetails(person)}
                  >
                    <Box className="flex items-center gap-2">
                      <h3 className="font-primary text-white font-medium text-sm">
                        View details
                      </h3>
                      <img src={arrowRight} alt="Arrow" />
                    </Box>
                  </Button>
                </Box>
              </Paper>
            </Grid2>
          ))}
      </Grid2>
      <PageNumberPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
      {filtered.length === 0 && (
        <Typography className="p-8 text-center" color="text.secondary">
          No customers match your search.
        </Typography>
      )}
      <CustomerChitDrawer
        customer={selected}
        details={customerDetails}
        loading={detailsLoading}
        error={detailsError}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

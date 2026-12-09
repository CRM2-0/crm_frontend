import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  Avatar,
  Box,
  Grid2,
  Pagination,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import PageHeader from "@/components/common/PageHeader";
import MetricCard from "@/components/common/MetricCard";
import CurrencyRupeeOutlinedIcon from "@mui/icons-material/CurrencyRupeeOutlined";
import { dueCustomers } from "./CollectionsPage";
import InstallmentCard from "../components/PendingInstallment";
import userIcon from "../../../assets/icons/userIcon.svg";

const PAGE_SIZE = 20;
const titles = {
  dues: "Customers due today & upcoming",
  "follow-up": "Unfollow-up",
  "long-pending": "Long arrears",
};

export default function CollectionListPage() {
  const { listType = "dues" } = useParams();
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [dueTab, setDueTab] = useState(
    Math.min(2, Math.max(0, Number(searchParams.get("tab")) || 0)),
  );
  const [followUpTab, setFollowUpTab] = useState(0);
  const customers = useMemo(() => {
    if (listType === "long-pending") {
      return dueCustomers.filter((customer) => customer.longInstallments > 0);
    }
    if (listType === "dues") {
      return dueCustomers.filter((customer) =>
        dueTab === 0
          ? customer.currentDue > 0
          : dueTab === 1
            ? customer.nextDue > 0
            : customer.arrearsDue > 0,
      );
    }
    if (listType === "follow-up") {
      const contactType = followUpTab === 0 ? "visit" : "call";
      return dueCustomers.filter((customer) =>
        customer.followUp.toLowerCase().includes(contactType),
      );
    }
    return dueCustomers;
  }, [dueTab, followUpTab, listType]);
  const pageCount = Math.max(1, Math.ceil(customers.length / PAGE_SIZE));
  const pageCustomers = customers.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  return (
    <>
      <PageHeader
        title="Collection & Arrears"
        breadcrumbs={[
          { label: "Collection & Arrears", to: "/collections" },
          { label: titles[listType] || "All customers" },
        ]}
        showHeaderActions
      />
      <Grid2 container spacing={1.5} className="mb-4">
        {[
          ["Total pending amount", "₹48L", "#EDAA35"],
          ["Total current due", "₹26.7L", "#000A49"],
          ["Total next due", "₹26.7L", "#000A49"],
          ["Total long pendings", "₹13.5L", "#D95252"],
        ].map(([label, value, accent]) => (
          <Grid2 key={label} size={{ xs: 6, md: 3 }}>
            <MetricCard
              label={label}
              value={value}
              accent={accent}
              icon={CurrencyRupeeOutlinedIcon}
            />
          </Grid2>
        ))}
      </Grid2>
      <h1 className="font-bold font-serif text-lg text-section_head">
        {titles[listType] || "All customers"}
      </h1>
      <Paper
        variant="outlined"
        sx={{ p: { xs: 1.5, md: 2 }, borderColor: "#E3E6EC" }}
      >
        {(listType === "dues" || listType === "follow-up") && (
          <Tabs
            value={listType === "dues" ? dueTab : followUpTab}
            onChange={(_, value) => {
              if (listType === "dues") setDueTab(value);
              else setFollowUpTab(value);
              setPage(1);
            }}
            variant="fullWidth"
            sx={{
              mb: 2,
              borderBottom: "1px solid #E3E6EC",
              "& .MuiTabs-indicator": { bgcolor: "#EDC27F" },
            }}
          >
            {listType === "dues" ? (
              <Tab label="Current dues" />
            ) : (
              <Tab label="Visit" />
            )}
            {listType === "dues" ? (
              <Tab label="Next dues" />
            ) : (
              <Tab label="Call" />
            )}
            {listType === "dues" && <Tab label="Arrear dues" />}
          </Tabs>
        )}
        <Grid2 container spacing={1} sx={{ gap: "8px" }}>
          {pageCustomers.map((customer, index) => (
            <Grid2
              key={`${customer.chitId}-${customer.name}`}
              sx={{ minWidth: 0 }}
              size={{
                xs: 12,
                sm: 6,
                md: listType === "dues" ? 4 : 6,
                lg:
                  listType === "dues" ? 3 : listType === "long-pending" ? 4 : 3,
              }}
            >
              {listType === "long-pending" ? (
                <InstallmentCard customer={customer} />
              ) : listType === "dues" ? (
                <Box
                  sx={{
                    display: "flex",
                    minHeight: 78,
                    alignItems: "center",
                    gap: 1,
                    border: "1.5px solid #E3E6EC",
                    borderRadius: "9px",
                    bgcolor: "#fff",
                    p: 1,
                    boxShadow: "0 2px 8px #0000000f",
                  }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      flexShrink: 0,
                      bgcolor: ["#59b6bb", "#c56563", "#685dc2", "#bd5eaa"][
                        index % 4
                      ],
                    }}
                  >
                    {customer.name[0]}
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography noWrap sx={{ fontSize: 13 }}>
                      {customer.name}
                    </Typography>
                    <Typography noWrap sx={{ fontSize: 13 }}>
                      {customer.branch} · {customer.chitId}
                    </Typography>
                    <Typography noWrap sx={{ fontSize: 13 }}>
                      {customer.schemeId}
                    </Typography>
                    <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                      ₹
                      {Number(
                        dueTab === 0
                          ? customer.currentDue
                          : dueTab === 1
                            ? customer.nextDue
                            : customer.arrearsDue,
                      ).toLocaleString("en-IN")}
                    </Typography>
                  </Box>
                </Box>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    minHeight: 96,
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    border: "1px solid #000A49",
                    borderRadius: "10px",
                    bgcolor: "#EEF0F8",
                    p: 1.5,
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography noWrap sx={{ fontSize: 13, color: "#000A49" }}>
                      {customer.name} · {customer.chitId}
                    </Typography>
                    <Typography sx={{ fontSize: 13, color: "#000A49" }}>
                      {customer.branch}
                    </Typography>
                    <Typography noWrap sx={{ fontSize: 13, color: "#000A49" }}>
                      {customer.schemeId}
                    </Typography>
                    <Typography noWrap sx={{ fontSize: 13, color: "#000A49" }}>
                      {customer.followUp}
                    </Typography>
                  </Box>
                  <Box
                    component="img"
                    src={userIcon}
                    alt=""
                    sx={{ width: 34, height: 34, flexShrink: 0 }}
                  />
                </Box>
              )}
            </Grid2>
          ))}
          {pageCustomers.length === 0 && (
            <Grid2 size={12}>
              <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
                No customers to show.
              </Typography>
            </Grid2>
          )}
        </Grid2>
        <Box
          component="nav"
          aria-label="Customer list pages"
          sx={{ display: "flex", justifyContent: "center", mt: 3 }}
        >
          <Pagination
            count={pageCount}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
            shape="rounded"
          />
        </Box>
      </Paper>
    </>
  );
}

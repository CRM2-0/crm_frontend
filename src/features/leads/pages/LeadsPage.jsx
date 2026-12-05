import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Slider,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import PageHeader from "@/components/common/PageHeader";
import FullScreenLoader from "@/components/common/FullScreenLoader";
import TableComponent from "@/components/table/TableComponent";
import InputComponent from "@/components/form/InputComponent";
import DropDown from "@/components/form/DropDown";
import DateComponent from "@/components/form/DateComponent";
import ButtonComponent from "@/components/form/ButtonComponent";
import LeadFilters from "../components/LeadFilters";
import LeadSummaryStrip from "../components/LeadSummaryStrip";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchLeads,
  createLead,
  selectLeadCreateError,
  selectLeadCreateStatus,
  selectLeadError,
  selectLeadFilters,
  selectLeadPagination,
  selectLeads,
  selectLeadStatus,
  setFilters,
  setLimit,
  setPage,
} from "../leadSlice";
import SearchComponent from "../../../components/common/SearchComponent";
import TextAreaComponent from "../../../components/form/TextAreaComponent";

const previewLeads = [
  {
    id: "preview-1",
    branch: "Chennai",
    customer_name: "Anitha Selvan",
    enquiry_date: "01 Oct 2026",
    phone_no: "+91 98765 67890",
    source: "Walk-in",
    status: "CONVERTED",
    canvasser_name: "A. Arun",
    address: "Anna Nagar, Chennai",
    interested_chit_value: "₹5L",
    reason: "Customer is still deciding on the chit scheme.",
  },
  {
    id: "preview-2",
    branch: "Chennai",
    customer_name: "S. Sumathi",
    enquiry_date: "03 Oct 2026",
    phone_no: "+91 98765 43210",
    source: "Digital",
    status: "PENDING",
    canvasser_name: "S. Devi",
    address: "Chennai",
    interested_chit_value: "₹10L",
    reason: "Requested a follow-up call.",
  },
  {
    id: "preview-3",
    branch: "Salem",
    customer_name: "K. Ramesh",
    enquiry_date: "06 Oct 2026",
    phone_no: "+91 98765 61234",
    source: "Referral",
    status: "LOST",
    canvasser_name: "M. Selvan",
    address: "Salem",
    interested_chit_value: "₹5L",
    reason: "Not interested at this time.",
  },
  {
    id: "preview-4",
    branch: "Coimbatore",
    customer_name: "P. Kumar",
    enquiry_date: "08 Oct 2026",
    phone_no: "+91 98765 65432",
    source: "Walk-in",
    status: "PENDING",
    canvasser_name: "A. Arun",
    address: "Coimbatore",
    interested_chit_value: "₹2L",
    reason: "Comparing available schemes.",
  },
];

export default function LeadsPage() {
  const dispatch = useDispatch();
  const leads = useSelector(selectLeads);
  const pagination = useSelector(selectLeadPagination);
  const filters = useSelector(selectLeadFilters);
  const status = useSelector(selectLeadStatus);
  const error = useSelector(selectLeadError);
  const createError = useSelector(selectLeadCreateError);
  const createStatus = useSelector(selectLeadCreateStatus);
  const usingPreview = status === "failed" && leads.length === 0;
  const tableData = usingPreview ? previewLeads : leads;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [searchInput, setSearchInput] = useState(filters.search);
  const [form, setForm] = useState({
    customer_name: "",
    phone_no: "",
    enquiry_date: "",
    branch: "",
    address: "",
    interested_chit_value: 5,
    source: "",
    status: "PENDING",
    canvasser_name: "",
    reason: "",
  });

  useEffect(() => {
    const request = dispatch(fetchLeads({ ...pagination, ...filters }));
    return () => request.abort();
  }, [dispatch, pagination.page, pagination.limit, filters]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (searchInput !== filters.search)
        dispatch(setFilters({ search: searchInput }));
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [dispatch, searchInput, filters.search]);

  const columns = useMemo(
    () => [
      {
        key: "sno",
        label: "S.no",
        render: (_, index) =>
          (pagination.page - 1) * pagination.limit + index + 1,
      },
      { key: "branch", label: "Branch" },
      { key: "customer_name", label: "Customer Name" },
      { key: "enquiry_date", label: "Enquiry Date" },
      { key: "phone_no", label: "Phone No" },
      { key: "source", label: "Source" },
      {
        key: "status",
        label: "Status",
        render: (row) => {
          const label = row.status ?? "Unknown";
          const value = String(label).toLowerCase();
          const color = value.includes("convert")
            ? "success"
            : value.includes("lost")
              ? "error"
              : value.includes("progress") || value.includes("pending")
                ? "info"
                : "warning";
          return <Chip label={label} size="small" color={color} />;
        },
      },
      { key: "canvasser_name", label: "Canvasser Name" },
      {
        key: "action",
        label: "Action",
        render: (row) => (
          <Button
            size="small"
            variant="contained"
            onClick={() => setSelectedLead(row)}
          >
            View details
          </Button>
        ),
      },
    ],
    [pagination.page, pagination.limit],
  );

  const updateSearch = (event) => setSearchInput(event.target.value);
  const updateForm = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));
  const submitLead = async (event) => {
    event.preventDefault();
    try {
      await dispatch(createLead(form)).unwrap();
      setDialogOpen(false);
      setForm({
        customer_name: "",
        phone_no: "",
        enquiry_date: "",
        branch: "",
        address: "",
        interested_chit_value: 5,
        source: "",
        status: "PENDING",
        canvasser_name: "",
        reason: "",
      });
      dispatch(fetchLeads({ ...pagination, ...filters }));
    } catch {
      // The rejected request is shown in the dialog through createError.
    }
  };

  return (
    <>
      {status === "loading" && <FullScreenLoader label="Loading leads…" />}
      <PageHeader title="Lead & Enquiry Management" showHeaderActions />

      <div className="space-y-3">
        <div className="w-full flex justify-end">
          <button
            onClick={() => setDialogOpen(true)}
            className="shadow-crm py-2 px-5 rounded-md bg-secondary inline-flex items-center gap-2"
          >
            <AddRoundedIcon sx={{ fontSize: "14px", color: "text-primary" }} />
            <h1 className="text-sm font-medium font-primary text-primary">
              Add New Enquiry
            </h1>
          </button>
        </div>
        <LeadSummaryStrip />
        <LeadSummaryStrip source />
      </div>
      <div className="mt-8 space-y-3">
        <LeadFilters
          filters={filters}
          onChange={(next) => {
            setSearchInput(next.search);
            dispatch(setFilters(next));
          }}
        />
      </div>
      {error && (
        <Alert severity="warning" className="my-3">
          Live lead data is unavailable: {error} Showing sample records so you
          can preview the screen.
        </Alert>
      )}
      <div className="mt-8 shadow-crm py-2 px-5 rounded-md bg-white text-primary">
        <div className="flex flex-row items-center justify-between p-1">
          <h1 className="font-serif text-lg font-bold text-primary">
            Enquiry Records
          </h1>
          <SearchComponent
            placeholder="Search"
            // value={search}
            // onChange={(e) => setSearch(e.target.value)}
            width="340px"
            height="40px"
          />
        </div>
        <div className="mt-4">
          <TableComponent
            columns={columns}
            data={tableData}
            initialDataCount={
              usingPreview ? tableData.length : pagination.total
            }
            page={pagination.page}
            pageSize={pagination.limit}
            onPageSizeChange={(limit) => dispatch(setLimit(limit))}
            onPageChange={(page) => dispatch(setPage(page))}
            // serverSide={!usingPreview}
            // emptyMessage="No enquiry records found."
            minWidth={1100}
          />
        </div>
      </div>
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: "6px",
            background:
              "linear-gradient(180deg, #E9EDF6 0%, #F5F7FB 50%, #E5EAF4 100%)",
          },
        }}
      >
        <div className="flex flex-col gap-2 pt-4 pl-6">
          <h1 className="text-lg font-semibold font-serif text-primary">
            Add New Enquiry
          </h1>
          <p className="text-xs font-medium font-primary text-body_txt">
            Enter the potential customer's details and chit scheme interest.
          </p>
        </div>
        <DialogContent
          sx={{
            borderRadius: "6px",
            overflowY: "auto",
            scrollbarWidth: "none", // Firefox
            "&::-webkit-scrollbar": {
              display: "none", // Chrome, Edge, Safari
            },
          }}
        >
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <DropDown
              required
              label="Branch"
              name="branch"
              value={form.branch}
              onChange={updateForm("branch")}
              data={["Chennai", "Salem", "Trichy", "Coimbatore"].map(
                (value) => ({
                  name: value,
                  value,
                }),
              )}
              valueKey="value"
            />

            <InputComponent
              required
              label="Customer name"
              name="customer_name"
              value={form.customer_name}
              onChange={updateForm("customer_name")}
              maxLength={100}
            />

            <DateComponent
              required
              label="Enquiry date"
              title="Enquiry date"
              name="enquiry_date"
              value={form.enquiry_date}
              onChange={updateForm("enquiry_date")}
              size="small"
            />

            <InputComponent
              required
              label="Phone number"
              name="phone_no"
              value={form.phone_no}
              onChange={updateForm("phone_no")}
              inputProps={{
                inputMode: "tel",
                maxLength: 20,
                pattern: "[+0-9 ()-]{7,20}",
              }}
              size="small"
            />

            <div className="sm:col-span-2">
              <TextAreaComponent
                label="Address"
                name="address"
                value={form.address}
                onChange={updateForm("address")}
                resize="vertical"
                fullWidth
              />
            </div>
            <InputComponent
              required
              label="Interested Chit Value"
              name="interested_chit_value"
              value={form.phone_no}
              onChange={updateForm("interested_chit_value")}
              size="small"
            />
            <DropDown
              required
              label="Source"
              name="source"
              value={form.source}
              onChange={updateForm("source")}
              data={["Walk-in", "Referral", "Website", "Canvasser"].map(
                (value) => ({
                  name: value,
                  value,
                }),
              )}
              valueKey="value"
            />

            <DropDown
              required
              label="Status"
              name="status"
              value={form.status}
              onChange={updateForm("status")}
              data={[
                { name: "Pending", value: "PENDING" },
                { name: "In progress", value: "IN_PROGRESS" },
                { name: "Converted", value: "CONVERTED" },
                { name: "Lost", value: "LOST" },
              ]}
              valueKey="value"
            />

            <InputComponent
              label="Canvasser name"
              name="canvasser_name"
              value={form.canvasser_name}
              onChange={updateForm("canvasser_name")}
              maxLength={100}
            />

            <div className="sm:col-span-2">
              <TextAreaComponent
                label="Reason / notes"
                name="reason"
                value={form.reason}
                onChange={updateForm("reason")}
                resize="vertical"
                fullWidth
              />
            </div>
          </div>

          {createError && (
            <Alert severity="error" className="mt-3">
              {createError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions
          className="px-3 pb-3"
          sx={{
            borderRadius: "6px",
            paddingRight: "1.5rem",
            paddingBottom: "1rem",
          }}
        >
          {/* <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            type="submit"
            form="lead-create-form"
            variant="contained"
            disabled={createStatus === "loading"}
          >
            {createStatus === "loading" ? "Submitting…" : "Submit enquiry"}
          </Button> */}
          <ButtonComponent
            onClick={() => setDialogOpen(false)}
            label="Cancel"
            width="88px"
            backgroundColor="#EDC27F"
            color="#000A49"
          />
          <ButtonComponent
            label="Submit"
            onClick={() => submitLead}
            width="88px"
            backgroundColor="#000A49"
            color="#FFFF"
          />
        </DialogActions>
      </Dialog>
      <Dialog
        open={Boolean(selectedLead)}
        onClose={() => setSelectedLead(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Enquiry details</DialogTitle>
        <DialogContent>
          {selectedLead && (
            <>
              <Typography variant="subtitle2" fontWeight={700} className="mb-2">
                {selectedLead.customer_name}
              </Typography>
              <div className="mb-4 grid grid-cols-1 gap-2 rounded-md bg-slate-50 p-3 sm:grid-cols-2">
                {[
                  ["Branch", selectedLead.branch],
                  ["Enquiry date", selectedLead.enquiry_date],
                  ["Phone number", selectedLead.phone_no],
                  ["Address", selectedLead.address],
                  ["Interested chit value", selectedLead.interested_chit_value],
                  ["Source", selectedLead.source],
                  ["Status", selectedLead.status],
                  ["Canvasser name", selectedLead.canvasser_name],
                ].map(([label, value]) => (
                  <div key={label}>
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {value || "—"}
                    </Typography>
                  </div>
                ))}
              </div>
              <Typography variant="caption" color="text.secondary">
                Reason
              </Typography>
              <Typography variant="body2">
                {selectedLead.reason || "No reason provided."}
              </Typography>
            </>
          )}
        </DialogContent>
        <DialogActions className="px-3 pb-3">
          <Button onClick={() => setSelectedLead(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

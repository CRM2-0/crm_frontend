import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  SwipeableDrawer,
  Typography,
} from "@mui/material";
import call from "../../../assets/icons/call-dropped_svgrepo.com.svg";
import { Link } from "react-router-dom";

const pick = (source, ...keys) => {
  for (const key of keys) {
    const value = source?.[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return "—";
};

const toCount = (value, fallback = 0) => {
  const count = Number.parseInt(String(value ?? ""), 10);
  return Number.isFinite(count) ? count : fallback;
};

function DetailSection({ title, rows }) {
  return (
    <Box component="section" className="space-y-1.5">
      <h1 className="font-serif font-bold text-primary text-sm uppercase">
        {title}
      </h1>
      <Box className="space-y-2 rounded-md bg-white px-3 py-3.5">
        {rows.map(([label, value]) => (
          <Box key={label} className="flex items-start justify-between gap-3">
            <Typography
              sx={{ color: "#343A46", fontSize: 14, fontWeight: 500 }}
            >
              {label}
            </Typography>
            <Typography
              sx={{
                color: "#343A46",
                fontSize: 14,
                fontWeight: 700,
                textAlign: "right",
              }}
            >
              {value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function InstallmentGrid({ paid, total }) {
  const safeTotal = Math.max(0, Math.min(Number(total) || 0, 100));
  const safePaid = Math.max(0, Math.min(Number(paid) || 0, safeTotal));

  if (!safeTotal) return null;

  return (
    <Box
      role="img"
      aria-label={`${safePaid} of ${safeTotal} installments paid`}
      className="grid grid-cols-10 gap-1.5"
    >
      {Array.from({ length: safeTotal }, (_, index) => (
        <Box
          key={index}
          sx={{
            width: 14,
            height: 14,
            borderRadius: "2px",
            bgcolor:
              index < safePaid
                ? "#25845A"
                : index === safePaid
                  ? "#fff"
                  : "#737B89",
            border: index === safePaid ? "1px solid #D99A2B" : "none",
          }}
        />
      ))}
    </Box>
  );
}

function PaymentSection({ details, summary }) {
  const payment =
    details.payment ?? details.paymentDetails ?? details.payment_details ?? {};
  const paid = toCount(
    pick(payment, "installmentsPaid", "installments_paid", "paidInstallments"),
    toCount(summary.paidInstallments),
  );
  const total = toCount(
    pick(
      payment,
      "totalInstallments",
      "total_installments",
      "installmentsTotal",
    ),
    toCount(summary.totalInstallments),
  );

  return (
    <Box component="section" className="space-y-1.5">
      <h1 className="font-serif font-bold text-primary text-sm uppercase">
        Payment details
      </h1>
      <Box className="space-y-3 rounded-lg bg-white p-3">
        <Box className="grid grid-cols-2 gap-3 text-center">
          {[
            [
              "Total paid amount",
              pick(
                payment,
                "totalPaidAmount",
                "total_paid_amount",
                "paidAmount",
              ),
            ],
            [
              "Pending dues",
              pick(payment, "pendingDues", "pending_dues", "pendingAmount"),
            ],
          ].map(([label, value]) => (
            <Box
              key={label}
              className="rounded-md border border-slate-200 px-2 py-2"
            >
              <Typography
                sx={{ color: "#343A46", fontSize: 14, fontWeight: 500 }}
              >
                {label}
              </Typography>
              <Typography
                sx={{
                  mt: 0.5,
                  color: "#343A46",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {value}
              </Typography>
            </Box>
          ))}
        </Box>
        {total > 0 && (
          <>
            <Typography
              sx={{
                color: "#737B89",
                fontSize: 12,
                display: "flex",
                flexDirection: "row",
                gap: 0.5,
              }}
            >
              <h1 className="font-primary font-bold text-primary text-xs">
                {" "}
                {paid} of {total}{" "}
              </h1>
              <p>Installments</p>
            </Typography>
            <InstallmentGrid paid={paid} total={total} />
          </>
        )}
      </Box>
    </Box>
  );
}

function OtherChitsSection({ chits, fallbackBranch }) {
  if (!chits.length) return null;

  return (
    <Box component="section" className="space-y-2">
      <h1 className="font-serif font-bold text-primary text-sm uppercase">
        Other chits
      </h1>
      <Box className="overflow-hidden rounded-xl bg-white">
        {chits.map((item, index) => {
          const total = toCount(
            pick(
              item,
              "totalInstallments",
              "total_installments",
              "installmentCount",
              "installment_count",
            ),
          );
          const paid = Math.min(
            total,
            toCount(
              pick(
                item,
                "paidInstallments",
                "paid_installments",
                "installmentsPaid",
                "paid",
              ),
            ),
          );
          const pending = toCount(
            pick(
              item,
              "pendingInstallments",
              "pending_installments",
              "installmentsPending",
              "pending",
            ),
            Math.max(total - paid, 0),
          );
          const percentage = Math.max(
            0,
            Math.min(
              100,
              toCount(
                pick(
                  item,
                  "progressPercentage",
                  "progress_percentage",
                  "completionPercentage",
                  "completion_percentage",
                ),
                total > 0 ? Math.round((paid / total) * 100) : 0,
              ),
            ),
          );

          return (
            <Box
              key={
                pick(item, "chitId", "chit_id", "id") === "—"
                  ? index
                  : pick(item, "chitId", "chit_id", "id")
              }
              className={`space-y-4 p-4 ${index > 0 ? "border-t border-slate-200" : ""}`}
            >
              <Box className="flex items-start justify-between gap-3">
                <Typography
                  sx={{ color: "#343A46", fontSize: 14, fontWeight: 500 }}
                >
                  Chit ID : {pick(item, "chit_id")}
                </Typography>
                <Chip
                  label={
                    pick(item, "status", "chitStatus", "chit_status") === "—"
                      ? "Active"
                      : pick(item, "status", "chitStatus", "chit_status")
                  }
                  size="small"
                  sx={{
                    bgcolor: "#E5F4EC",
                    color: "#25845A",
                    fontWeight: 700,
                    textTransform: "lowercase",
                    borderRadius: "5px",
                    paddingBlock: "6px",
                    paddingInline: "8px",
                  }}
                  icon={
                    <Box
                      component="span"
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: "#25845A",
                      }}
                    />
                  }
                />
              </Box>
              <h1
                style={{
                  color: "#737B89",
                  fontSize: 14,
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {pick(item, "branch", "branchName", "branch_name") === "—"
                  ? fallbackBranch
                  : pick(item, "branch", "branchName", "branch_name")}
              </h1>
              <Box className="grid grid-cols-[72px_repeat(3,minmax(0,1fr))] items-center gap-3 pt-1">
                <Box className="relative grid size-[68px] place-items-center">
                  <CircularProgress
                    variant="determinate"
                    value={100}
                    size={68}
                    thickness={4}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      zIndex: 0,
                      color: "#E2E8F0",
                    }}
                  />
                  <CircularProgress
                    variant="determinate"
                    value={percentage}
                    size={68}
                    thickness={4}
                    sx={{
                      zIndex: 1,
                      color: "#000A49",
                      "& .MuiCircularProgress-circleDeterminate": {
                        strokeLinecap: "round",
                      },
                    }}
                  />
                  <Typography
                    sx={{
                      position: "absolute",
                      color: "#EDC27F",
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {percentage}%
                  </Typography>
                </Box>
                {[
                  ["Total", total],
                  ["Paid", paid],
                  ["Pending", pending],
                ].map(([label, value]) => (
                  <Box key={label} className="text-center">
                    <Typography
                      sx={{ color: "#343a49", fontSize: 15, fontWeight: 700 }}
                    >
                      {label}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 2,
                        color: "#343a49",
                        fontSize: 15,
                        fontWeight: 700,
                      }}
                    >
                      {value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

export default function CustomerChitDrawer({
  customer,
  details,
  loading = false,
  error,
  onClose,
}) {
  if (!customer) return null;
  const record = details ?? {};
  const profile = record.customer ?? record.profile ?? record;
  const selectedChit = record.chit ?? record.chitDetails ?? record.chit_details;
  const chit = selectedChit ?? record;
  const allChits =
    record.otherChits ??
    record.other_chits ??
    record.chits ??
    profile.otherChits ??
    profile.other_chits ??
    customer.otherChits ??
    [];
  const applicantId =
    pick(profile, "applicant_id", "applicantId") === "—"
      ? customer.applicant_id
      : pick(profile, "applicant_id", "applicantId");
  const currentChitId = selectedChit
    ? pick(selectedChit, "chit_id", "chitId", "id")
    : customer.chit;
  const otherChits = (Array.isArray(allChits) ? allChits : []).filter(
    (item) => {
      const itemApplicantId = pick(item, "applicant_id", "applicantId");
      const belongsToApplicant =
        itemApplicantId === "—" ||
        String(itemApplicantId) === String(applicantId);
      const itemChitId = pick(item, "chit_id", "chitId", "id");
      return belongsToApplicant && itemChitId !== currentChitId;
    },
  );
  const sureties =
    record.sureties ??
    record.suretyDetails ??
    record.surety_details ??
    (record.surety ? [record.surety] : []);
  const surety = Array.isArray(sureties) ? (sureties[0] ?? {}) : sureties;
  const phone = pick(
    profile,
    "mobileNumber",
    "mobile_number",
    "phoneNumber",
    "phone",
    "phone_no",
  );
  const prizeType =
    pick(chit, "prizeType", "prize_type", "prize") !== "—"
      ? pick(chit, "prizeType", "prize_type", "prize")
      : customer.prize;
  const totalInstallments = toCount(
    pick(
      chit,
      "totalInstallments",
      "total_installments",
      "installmentCount",
      "installment_count",
    ),
    toCount(customer.totalInstallments),
  );
  const paidInstallments = toCount(
    pick(chit, "paidInstallments", "paid_installments", "installmentsPaid"),
    toCount(customer.paidInstallments),
  );

  return (
    <SwipeableDrawer
      anchor="right"
      open
      onOpen={() => {}}
      onClose={onClose}
      disableSwipeToOpen
      transitionDuration={{ enter: 420, exit: 320 }}
      SlideProps={{
        easing: {
          enter: "cubic-bezier(0.22, 1, 0.36, 1)",
          exit: "cubic-bezier(0.4, 0, 1, 1)",
        },
      }}
      PaperProps={{
        sx: {
          m: 0,
          display: "flex",
          flexDirection: "column",
          width: { xs: "75vw", sm: 380, md: 410 },
          maxWidth: "100%",
          height: "100dvh",
          maxHeight: "100dvh",
          borderRadius: 1,
          background:
            "linear-gradient(180deg, #E9EDF6 0%, #F5F7FB 50%, #E5EAF4 100%)",
          overflow: "hidden",
        },
      }}
    >
      <Box className="flex min-h-0 flex-1 flex-col gap-3">
        <Box className="flex items-center justify-between gap-2 px-3 pb-2 pt-3">
          <Chip
            component={Link}
            to="/customer-360/family-chit"
            clickable
            label={
              pick(chit, "familyName", "family_name", "type") === "—"
                ? "Family Chit"
                : pick(chit, "familyName", "family_name", "type")
            }
            sx={{
              flex: 1,
              height: 24,
              borderRadius: 1,
              bgcolor: "#000a49",
              paddingBlock: 2.5,
              paddingInline: 1,
              color: "white",
              fontSize: 14,
              fontWeight: 700,
              textDecoration: "none",
              "&:hover": { bgcolor: "#162568" },
            }}
          />
        </Box>
        <Box className="flex items-center justify-between gap-2 px-3 pb-2">
          <Chip
            label={prizeType}
            size="small"
            sx={{
              bgcolor: "#000a49",
              color: "white",
              borderRadius: 1,
              paddingBlock: 1,
              paddingInline: 0.75,
              fontSize: 12,
              fontWeight: 700,
            }}
          />
          <Chip
            label={
              pick(chit, "status", "chitStatus", "chit_status") === "—"
                ? customer.status
                : pick(chit, "status", "chitStatus", "chit_status")
            }
            size="small"
            icon={
              <Box
                component="span"
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  bgcolor: "white",
                }}
              />
            }
            sx={{
              bgcolor: "#000a49",
              color: "white",
              fontSize: 12,
              fontWeight: 700,
              borderRadius: 1,
              paddingBlock: 1,
              paddingInline: 0.75,
            }}
          />
          <div className="flex flex-row gap-2 items-center justify-between bg-primary text-white px-2 py-1 border rounded-md">
            <img src={call} alt="call" />
            <h1 className="font-primary font-bold text-xs ">Call</h1>
          </div>
        </Box>

        <Box
          className="customer-chit-drawer__scroll min-h-0 flex-1 space-y-3 overflow-y-auto px-3 pb-4 pt-1"
          sx={{
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {loading && (
            <Box
              className="flex items-center justify-center gap-2 py-2"
              role="status"
            >
              <CircularProgress size={16} />
              <Typography sx={{ color: "#697386", fontSize: 12 }}>
                Loading customer details…
              </Typography>
            </Box>
          )}
          {error && (
            <Alert severity="error" sx={{ py: 0.25, fontSize: 12 }}>
              {error} Showing the customer summary while details are
              unavailable.
            </Alert>
          )}

          <DetailSection
            title="Customer information"
            rows={[
              ["Applicant ID", applicantId],
              [
                "Full name",
                pick(profile, "fullName", "full_name", "name") === "—"
                  ? customer.name
                  : pick(profile, "fullName", "full_name", "name"),
              ],
              [
                "Branch",
                pick(profile, "branch", "branchName", "branch_name") === "—"
                  ? customer.branch
                  : pick(profile, "branch", "branchName", "branch_name"),
              ],
              ["Mobile number", phone],
              [
                "Address",
                pick(profile, "address", "fullAddress", "full_address"),
              ],
            ]}
          />

          <DetailSection
            title="Chit details"
            rows={[
              [
                "Chit ID",
                pick(chit, "chitId", "chit_id", "id") === "—"
                  ? customer.chit
                  : pick(chit, "chitId", "chit_id", "id"),
              ],
              [
                "Lot number",
                pick(chit, "lotNumber", "lot_number", "lot") === "—"
                  ? customer.lot
                  : pick(chit, "lotNumber", "lot_number", "lot"),
              ],
              [
                "Installment number",
                pick(chit, "installmentNumber", "installment_number") === "—"
                  ? `${paidInstallments} of ${totalInstallments}`
                  : pick(chit, "installmentNumber", "installment_number"),
              ],
              [
                "Chit value",
                pick(chit, "chitValue", "chit_value", "value") === "—"
                  ? customer.value
                  : pick(chit, "chitValue", "chit_value", "value"),
              ],
              [
                "Duration",
                pick(chit, "duration", "durationMonths", "duration_months") ===
                "—"
                  ? customer.duration
                  : pick(chit, "duration", "durationMonths", "duration_months"),
              ],
              ["Auction", pick(chit, "auctionStatus", "auction_status")],
              ["Prize/Non prize", prizeType],
              ["Prize amount", pick(chit, "prizeAmount", "prize_amount")],
              ["Payment status", pick(chit, "paymentStatus", "payment_status")],
              [
                "Canvasser",
                pick(chit, "canvasserName", "canvasser_name", "canvasser") ===
                "—"
                  ? customer.canvasser
                  : pick(chit, "canvasserName", "canvasser_name", "canvasser"),
              ],
            ]}
          />

          <PaymentSection details={record} summary={customer} />

          <DetailSection
            title="Surety details"
            rows={[
              ["Name", pick(surety, "name", "fullName", "full_name")],
              [
                "Mobile number",
                pick(surety, "mobileNumber", "mobile_number", "phone"),
              ],
              [
                "Address",
                pick(surety, "address", "fullAddress", "full_address"),
              ],
              ["Relationship", pick(surety, "relationship", "relation")],
            ]}
          />

          <OtherChitsSection
            chits={otherChits}
            fallbackBranch={customer.branch}
          />
        </Box>
      </Box>
    </SwipeableDrawer>
  );
}

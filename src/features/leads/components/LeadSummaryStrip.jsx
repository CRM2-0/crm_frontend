import { Box, Stack, Typography } from "@mui/material";

const leads_Canvasser = "#000A49";
const pendings_Walkin = "#D99A2B";
const converted_Referral = "#25845A";
const lost = "#C62828";
const digital = "#7865B5";
const entity_cus = "#64748B";

const leadMetrics = [
  {
    label: "Total Leads",
    value: "48,712",
    percentage: "36%",
    color: leads_Canvasser,
  },
  { label: "Pending", value: "912", percentage: "45%", color: pendings_Walkin },
  {
    label: "Converted",
    value: "768",
    percentage: "12%",
    color: converted_Referral,
  },
  { label: "Lost", value: "48", percentage: "7%", color: lost },
];

const sourceMetrics = [
  {
    label: "Canvasser",
    value: "912",
    percentage: "36%",
    color: leads_Canvasser,
  },
  {
    label: "Referral",
    value: "98",
    percentage: "45%",
    color: converted_Referral,
  },
  { label: "Digital", value: "123", percentage: "12%", color: digital },
  { label: "Walk-in", value: "76", percentage: "7%", color: pendings_Walkin },
  {
    label: "Entity customer",
    value: "167",
    percentage: "7%",
    color: entity_cus,
  },
];

function MiniBar({ color, percentage }) {
  return (
    <Box className="h-10 w-7 rounded-sm bg-slate-100 flex items-end overflow-hidden">
      <Box
        className="w-full rounded-sm border"
        sx={{
          height: `${Number.parseFloat(percentage) || 0}%`,
          backgroundColor: color,
          borderColor: color,
        }}
      />
    </Box>
  );
}

const TAU = Math.PI * 2;
const point = (c, r, angle) => [
  c + r * Math.sin(angle),
  c - r * Math.cos(angle),
];
const fmt = (n) => Number(n.toFixed(3));
function slicePath(c, R, r, a0, a1, gap) {
  const d = gap / 2; // each slice gives up half of the gap on both of its edges
  const oStart = a0 + Math.asin(Math.min(1, d / R));
  const oEnd = a1 - Math.asin(Math.min(1, d / R));
  const iStart = a0 + Math.asin(Math.min(1, d / r));
  const iEnd = a1 - Math.asin(Math.min(1, d / r));

  if (oEnd - oStart <= 0 || iEnd - iStart <= 0) return null; // slice thinner than the gap

  const [ox0, oy0] = point(c, R, oStart);
  const [ox1, oy1] = point(c, R, oEnd);
  const [ix1, iy1] = point(c, r, iEnd);
  const [ix0, iy0] = point(c, r, iStart);
  const largeO = oEnd - oStart > Math.PI ? 1 : 0;
  const largeI = iEnd - iStart > Math.PI ? 1 : 0;

  return [
    `M${fmt(ox0)} ${fmt(oy0)}`,
    `A${R} ${R} 0 ${largeO} 1 ${fmt(ox1)} ${fmt(oy1)}`, // outer edge, clockwise
    `L${fmt(ix1)} ${fmt(iy1)}`, // straight cut
    `A${r} ${r} 0 ${largeI} 0 ${fmt(ix0)} ${fmt(iy0)}`, // inner edge, back
    "Z",
  ].join(" ");
}

function fullRingPath(c, R, r) {
  return [
    `M${c} ${c - R}`,
    `A${R} ${R} 0 1 1 ${c} ${c + R}`,
    `A${R} ${R} 0 1 1 ${c} ${c - R}`,
    `M${c} ${c - r}`,
    `A${r} ${r} 0 1 0 ${c} ${c + r}`,
    `A${r} ${r} 0 1 0 ${c} ${c - r}`,
    "Z",
  ].join(" ");
}

function Donut({ metrics = [], size = 96, thickness = 14, gap = 3 }) {
  const c = size / 2;
  const R = size / 2;
  const r = Math.max(1, R - thickness);

  const items = metrics
    .map((m) => ({
      color: m.color,
      value: Math.max(0, Number.parseFloat(m.percentage) || 0),
    }))
    .filter((m) => m.value > 0);

  const sum = items.reduce((s, m) => s + m.value, 0);
  const scale = sum > 100 ? 100 / sum : 1;

  let acc = 0;
  const slices = items.map((m, i) => {
    const share = m.value * scale;
    const a0 = (acc / 100) * TAU;
    acc += share;
    const a1 = (acc / 100) * TAU;
    const full = share >= 99.999;
    return {
      key: i,
      color: m.color,
      d: full ? fullRingPath(c, R, r) : slicePath(c, R, r, a0, a1, gap),
      rule: full ? "evenodd" : "nonzero",
    };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Donut chart: ${metrics
        .map((m) => `${m.label ?? ""} ${m.percentage}`.trim())
        .join(", ")}`}
      shapeRendering="geometricPrecision"
      style={{ display: "block", flex: "none" }}
    >
      {slices.map(
        (s) =>
          s.d && <path key={s.key} d={s.d} fill={s.color} fillRule={s.rule} />,
      )}
    </svg>
  );
}

function SourceBars({ metrics }) {
  return (
    <Stack direction="row" alignItems="end" spacing={0.5} className="h-24">
      {metrics.map((metric) => {
        const percentage = Number.parseFloat(metric.percentage) || 0;

        return (
          <Box
            key={metric.label}
            className="h-full w-5 rounded-sm bg-slate-100 flex items-end overflow-hidden"
            sx={{ width: "32px" }}
          >
            <Box
              className="w-full rounded-sm"
              sx={{
                height: `${percentage}%`,
                backgroundColor: metric.color,
              }}
            />
          </Box>
        );
      })}
    </Stack>
  );
}

function Metric({ metric }) {
  return (
    <Box className="min-w-24">
      <h1 className="font-primary font-semibold text-sm text-body_txt">
        {metric.label}
      </h1>

      <Typography variant="h6" fontWeight={700} sx={{ color: metric.color }}>
        {metric.value}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="end">
        <Typography variant="caption" sx={{ color: metric.color }}>
          {metric.percentage}
        </Typography>

        <MiniBar color={metric.color} percentage={metric.percentage} />
      </Stack>
    </Box>
  );
}

export default function LeadSummaryStrip({ source = false }) {
  const metrics = source ? sourceMetrics : leadMetrics;
  return (
    <Box className="shadow-crm rounded-lg border border-border bg-[#ffffff] p-4">
      <Box className="flex flex-wrap items-center justify-between gap-5 overflow-auto">
        <Box className="min-w-16">
          <h1 className="font-primary font-semibold text-sm text-body_txt">
            {source ? "Source" : "Leads"}
          </h1>
          <Box className="mt-2.5">
            {source ? (
              <SourceBars metrics={metrics} />
            ) : (
              <Donut metrics={metrics} />
            )}
          </Box>
        </Box>
        {metrics.map((metric) => (
          <Metric key={metric.label} metric={metric} />
        ))}
      </Box>
    </Box>
  );
}

import React, {
  useLayoutEffect,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Box, Button, Menu, MenuItem, Stack, Typography } from "@mui/material";
import * as am4core from "@amcharts/amcharts4/core";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";

am4core.useTheme(am4themes_animated);

const NAVY = "#00094a";
const GOLD = "#ecc07f";
const TEXT = "#3a3d4f";
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

// donut is drawn on a fixed 430 x 290 stage, scaled to fit its parent
const W = 430;
const H = 290;
const CX = 215;
const CY = 183;
const R = 102;
const INNER = 64;
const R_IN = (R * INNER) / 100; // hole of the main ring

// ── measured from the design (ring pixels fitted to circles) ──
const SHIFT = 18.6; // how far the LOWER slice is pulled out (px)
const PULLED_IN = R_IN - SHIFT - 0.6;
const SMALL_MID = -39; // lower slice is centred here (0 = 3 o'clock, clockwise)
const TUCK = 45; // max degrees the main ring runs UNDER the pulled slice
const BIG_ANCHOR = 158; // callout angle for the HIGHER slice
const PAD = 10; // callout dot distance from the main ring edge
const PAD_PULLED = 7.7; // callout dot distance from the pulled slice edge

// how strongly the pulled slice's angle follows its share (deg per % point)
const ANGLE_GAIN = 3.2;
const ANGLE_MAX = 64;

// animation timings (ms)
const SWEEP_MS = 700;
const CALLOUT_DELAY_MS = 600;
const CALLOUT_FADE_MS = 400;

const RANGES = [
  { label: "Last 3 month", count: 3 },
  { label: "Last 5 month", count: 5 },
  { label: "Last 6 month", count: 6 },
  { label: "Last 12 month", count: 12 },
];

const DEFAULT_ITEMS = [
  { label: "November", value: 6, compare: 3 },
  { label: "December", value: 7, compare: 4 },
  { label: "January", value: 5, compare: 3 },
  { label: "February", value: 6, compare: 4 },
  { label: "March", value: 8, compare: 5 },
  { label: "April", value: 7, compare: 3 },
  { label: "May", value: 9, compare: 5 },
  { label: "June", value: 8, compare: 4 },
  { label: "July", value: 7, compare: 5 },
  { label: "August", value: 9, compare: 4 },
  { label: "September", value: 8, compare: 4 },
  { label: "October", value: 7, compare: 5 },
];

const GROUP_W = 120; // width of one month group (px)
const BAR_W = 36;

function Chevron({ color }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2 4.25 6 8l4-3.75"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Arrow({ dir, color }) {
  return (
    <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
      <path
        d={dir === "left" ? "M10 0 0 6l10 6Z" : "M0 0l10 6-10 6Z"}
        fill={color}
      />
    </svg>
  );
}

const rad = (d) => (d * Math.PI) / 180;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// ─────────────────────────────────────────────────────────────
// PerformanceBars  (unchanged)
// ─────────────────────────────────────────────────────────────
export function PerformanceBars({
  items = DEFAULT_ITEMS,
  color = "#000b4b", // navy bar / button / scrollbar
  accent = "#ecc17f", // gold bar
  height = 110, // height of the tallest bar (px)
  unit = "L",
  ranges = RANGES,
  defaultRange = 5, // how many months are shown first
  onRangeChange,
}) {
  const [count, setCount] = useState(defaultRange);
  const [anchor, setAnchor] = useState(null);
  const [thumb, setThumb] = useState({ w: 0, left: 0 });

  const scrollRef = useRef(null);
  const trackRef = useRef(null);
  const drag = useRef(null);

  // selected month range -> the data that is drawn (value changes here)
  const visible = useMemo(() => items.slice(-count), [items, count]);
  const activeLabel =
    ranges.find((r) => r.count === count)?.label ?? `Last ${count} month`;

  const max = useMemo(
    () =>
      Math.max(
        1,
        ...visible.map((it) => Number(it.value) || 0),
        ...visible.map(
          (it) => Number(it.compare ?? (it.value || 0) * 0.65) || 0,
        ),
      ),
    [visible],
  );

  const barH = (v) => `${Math.max(0, ((Number(v) || 0) / max) * height)}px`;

  // ---- custom scrollbar maths ----
  const syncThumb = useCallback(() => {
    const el = scrollRef.current;
    const tr = trackRef.current;
    if (!el || !tr) return;
    const trackW = tr.clientWidth;
    const ratio = Math.min(1, el.clientWidth / (el.scrollWidth || 1));
    const w = Math.max(40, ratio * trackW);
    const maxScroll = el.scrollWidth - el.clientWidth;
    const left = maxScroll > 0 ? (el.scrollLeft / maxScroll) * (trackW - w) : 0;
    setThumb({ w, left });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    const tr = trackRef.current;
    if (!el || !tr) return undefined;
    syncThumb();
    el.addEventListener("scroll", syncThumb, { passive: true });
    const ro = new ResizeObserver(syncThumb);
    ro.observe(el);
    ro.observe(tr);
    return () => {
      el.removeEventListener("scroll", syncThumb);
      ro.disconnect();
    };
  }, [syncThumb, visible.length]);

  // new range -> start from the first month again
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
    syncThumb();
  }, [count, syncThumb]);

  const nudge = (dir) =>
    scrollRef.current?.scrollBy({
      left: dir * GROUP_W * 2,
      behavior: "smooth",
    });

  const onThumbDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, scroll: scrollRef.current.scrollLeft };
  };
  const onThumbMove = (e) => {
    if (!drag.current) return;
    const el = scrollRef.current;
    const room = trackRef.current.clientWidth - thumb.w;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (room <= 0 || maxScroll <= 0) return;
    el.scrollLeft =
      drag.current.scroll + (e.clientX - drag.current.x) * (maxScroll / room);
  };
  const onThumbUp = () => {
    drag.current = null;
  };

  const pick = (r) => {
    setCount(r.count);
    setAnchor(null);
    onRangeChange?.(r);
  };

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "16px",
        p: { xs: 2, sm: 3 },
        width: "100%",
      }}
    >
      {/* ---- range dropdown (top right) ---- */}
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          onClick={(e) => setAnchor(e.currentTarget)}
          endIcon={<Chevron color="#fff" />}
          aria-haspopup="listbox"
          aria-expanded={Boolean(anchor)}
          sx={{
            bgcolor: color,
            color: "#fff",
            textTransform: "none",
            fontSize: 15,
            fontWeight: 400,
            borderRadius: "8px",
            px: 2.5,
            py: 1.1,
            "&:hover": { bgcolor: color, opacity: 0.92 },
          }}
        >
          {activeLabel}
        </Button>
        <Menu
          anchorEl={anchor}
          open={Boolean(anchor)}
          onClose={() => setAnchor(null)}
          slotProps={{
            paper: { sx: { mt: 0.5, borderRadius: "8px", minWidth: 150 } },
          }}
        >
          {ranges.map((r) => (
            <MenuItem
              key={r.count}
              selected={r.count === count}
              onClick={() => pick(r)}
              sx={{ fontSize: 14 }}
            >
              {r.label}
            </MenuItem>
          ))}
        </Menu>
      </Box>

      {/* ---- bars ---- */}
      <Box
        ref={scrollRef}
        sx={{
          mt: 2,
          overflowX: "auto",
          overflowY: "hidden",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        <Stack
          direction="row"
          alignItems="flex-end"
          sx={{
            minWidth: "100%",
            width: "max-content",
            justifyContent: "space-around",
            minHeight: height + 90,
          }}
        >
          {visible.map((item) => {
            const compare = item.compare ?? (Number(item.value) || 0) * 0.65;
            return (
              <Stack
                key={item.label}
                alignItems="center"
                sx={{ width: GROUP_W, flex: "1 0 auto", minWidth: GROUP_W }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "flex-end", gap: "4px" }}
                >
                  {[
                    { v: item.value, bg: color },
                    { v: compare, bg: accent },
                  ].map((bar, i) => (
                    <Box
                      key={i}
                      sx={{
                        width: BAR_W,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 14,
                          color: "#3f3f46",
                          lineHeight: 1.4,
                          mb: "3px",
                        }}
                      >
                        {Number(bar.v) || 0}
                        {unit}
                      </Typography>
                      <Box
                        sx={{
                          width: "100%",
                          height: barH(bar.v),
                          bgcolor: bar.bg,
                          transition: "height .45s ease",
                          "@media (prefers-reduced-motion: reduce)": {
                            transition: "none",
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Box>
                <Typography
                  sx={{
                    mt: 2.5,
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#3f3f46",
                  }}
                  className="whitespace-nowrap"
                >
                  {item.label}
                </Typography>
              </Stack>
            );
          })}
        </Stack>
      </Box>

      {/* ---- custom scrollbar ---- */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 3 }}>
        <Box
          component="button"
          type="button"
          aria-label="Scroll left"
          onClick={() => nudge(-1)}
          sx={{
            p: 0,
            border: 0,
            bgcolor: "transparent",
            cursor: "pointer",
            display: "flex",
          }}
        >
          <Arrow dir="left" color={color} />
        </Box>

        <Box
          ref={trackRef}
          sx={{
            position: "relative",
            flex: 1,
            height: 14,
            borderRadius: 999,
            border: "1px solid #e3e6f5",
            bgcolor: "#fff",
          }}
        >
          <Box
            onPointerDown={onThumbDown}
            onPointerMove={onThumbMove}
            onPointerUp={onThumbUp}
            onPointerCancel={onThumbUp}
            sx={{
              position: "absolute",
              top: -1,
              bottom: -1,
              width: thumb.w,
              left: thumb.left,
              borderRadius: 999,
              bgcolor: color,
              cursor: "grab",
              touchAction: "none",
              "&:active": { cursor: "grabbing" },
            }}
          />
        </Box>

        <Box
          component="button"
          type="button"
          aria-label="Scroll right"
          onClick={() => nudge(1)}
          sx={{
            p: 0,
            border: 0,
            bgcolor: "transparent",
            cursor: "pointer",
            display: "flex",
          }}
        >
          <Arrow dir="right" color={color} />
        </Box>
      </Box>
    </Box>
  );
}

export function HorizontalBars({ items = [] }) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    // vertical breathing room above the first bar / below the last bar
    <Stack spacing="24px" sx={{ py: 3, px: 0.5 }}>
      {items.map((item) => (
        <Box
          key={item.label}
          sx={{
            display: "grid",
            gridTemplateColumns: "46px 1fr",
            alignItems: "center",
            columnGap: "22px",
          }}
        >
          {/* value on the left */}
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 400,
              color: "#2d3748",
              textAlign: "right",
              whiteSpace: "nowrap",
            }}
          >
            ₹{item.value}L
          </Typography>

          {/* bar + label directly after the bar */}
          <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
            <Box
              sx={{
                height: 22,
                // 0.68 leaves room on the right for the branch name
                width: `${(item.value / max) * 68}%`,
                bgcolor: "#00094a",
                borderRadius: 0, // square ends, no track, as in the design
                flexShrink: 0,
              }}
            />
            <Typography
              sx={{
                ml: "22px",
                fontSize: 14,
                color: "#2d3748",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </Typography>
          </Box>
        </Box>
      ))}
    </Stack>
  );
}

// ─────────────────────────────────────────────────────────────
// callout layout from a slice angle (amCharts angles)
// ─────────────────────────────────────────────────────────────
const makeLayout = (angle, pulled) => {
  const r = R + (pulled ? SHIFT + PAD_PULLED : PAD);
  const side = Math.cos(rad(angle)) >= 0 ? 1 : -1;
  const upper = Math.sin(rad(angle)) < 0;
  const p0 = {
    x: CX + Math.cos(rad(angle)) * r,
    y: CY + Math.sin(rad(angle)) * r,
  };

  if (upper) {
    const p1 = { x: p0.x + side * 22, y: p0.y - 12 };
    const p2 = { x: p1.x + side * 16, y: p1.y };
    const p3 = { x: p2.x + side * 14, y: p2.y + 16 };
    return {
      points: [p0, p1, p2, p3],
      text: {
        x: clamp(p3.x - side * 4, 60, W - 80),
        y: Math.min(H - 10, p3.y + 19),
        align: side > 0 ? "left" : "right",
      },
    };
  }
  const p1 = { x: p0.x + side * 31, y: p0.y };
  const p2 = { x: p1.x + side * 18, y: p1.y + 21 };
  return {
    points: [p0, p1, p2],
    text: {
      x: clamp(p2.x, 45, W - 45),
      y: Math.min(H - 10, p2.y + 18),
      align: "center",
    },
  };
};

export const DEFAULT_DATA = [
  { category: "Collection", value: 270, color: GOLD },
  { category: "Arrear", value: 300, color: NAVY },
];

export function DonutChart({
  data = DEFAULT_DATA,
  onSliceClick,
  pulledCategory = "Collection", // gold slice is always the pulled-out one
}) {
  const boxRef = useRef(null);
  const divRef = useRef(null);
  const dataKey = JSON.stringify(
    data.map((item) => ({
      category: item.category,
      value: Number(item.value) || 0,
      color: item.color,
    })),
  );

  useLayoutEffect(() => {
    const items = data
      .map((d) => ({ ...d, value: Number(d.value) || 0 }))
      .filter((d) => d.value > 0);
    if (!items.length) return undefined;

    const total = items.reduce((s, d) => s + d.value, 0) || 1;
    const sweeps = items.map((d) => (360 * d.value) / total);

    let pulled = -1;
    if (items.length > 1) {
      const named = items.findIndex((d) => d.category === pulledCategory);
      pulled =
        named >= 0
          ? named
          : items.reduce((m, d, i) => (d.value < items[m].value ? i : m), 0);
    }

    const single = items.length === 1;
    const mirror = pulled > 0;

    // gold slice is ALWAYS centred at the same angle (top-right, as in the
    // reference image) - only its size changes with the percentage
    const GOLD_MID = -38.5;
    const pulledMid = mirror ? 180 - GOLD_MID : GOLD_MID;

    // when gold is bigger than 50% its two tips sit INSIDE the navy circle.
    // 1) the pull is reduced so the gap stays small
    // 2) the navy outer edge is pulled in (NAVY_R) so navy ends slightly
    //    INSIDE the gold tips and never shows outside the gold
    const MAX_POKE = 3; // px, how much pull is kept for big gold
    const INSIDE = 1.5; // px, how far navy stays inside the gold tips
    let SH = SHIFT;
    let inset = 0;
    if (pulled >= 0 && !single) {
      const c = -Math.cos(rad(sweeps[pulled] / 2));
      if (c > 1e-4) {
        SH = Math.min(SHIFT, MAX_POKE / c);
        inset = SH * c + INSIDE;
      }
    }

    const starts = new Array(items.length).fill(0);
    if (pulled >= 0) {
      starts[pulled] = pulledMid - sweeps[pulled] / 2;
      let cur = starts[pulled] + sweeps[pulled];
      items.forEach((_, i) => {
        if (i === pulled) return;
        starts[i] = cur;
        cur += sweeps[i];
      });
    } else {
      starts[0] = -90;
    }

    // ---- scale the fixed stage to fit its parent ----
    const box = boxRef.current;
    const stageEl = divRef.current;
    const fit = () => {
      const w = box.clientWidth || W;
      const h = box.clientHeight || H;
      stageEl.style.transform = `scale(${Math.min(w / W, h / H)})`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);

    // ---- stage ----
    const chart = am4core.create(stageEl, am4core.Container);
    if (chart.logo) chart.logo.disabled = true;
    chart.width = W;
    chart.height = H;
    chart.layout = "absolute";
    chart.opacity = 0;

    // ---- slices: navy ring first (bottom), gold slice last (top) ----
    const order = items.map((_, i) => i);
    if (pulled >= 0) {
      order.splice(order.indexOf(pulled), 1);
      order.push(pulled);
    }
    const rest = items.map((_, i) => i).filter((i) => i !== pulled);

    // ---- exact reference geometry ----
    // navy ring : R_IN .. NAVY_R      (centre CX, CY)
    // gold slice: (R_IN - SH) .. R    (same outer radius, moved by SH)
    const NAVY_R = R - inset;
    const GOLD_R = R;
    const GOLD_IN = R_IN - SH;

    let gcx = CX;
    let gcy = CY;
    let gStart = 0;
    let gEnd = 0;
    if (pulled >= 0) {
      gStart = starts[pulled];
      gEnd = starts[pulled] + sweeps[pulled];
      const gMid = gStart + sweeps[pulled] / 2;
      gcx = CX + Math.cos(rad(gMid)) * SH;
      gcy = CY + Math.sin(rad(gMid)) * SH;
    }

    // angle (around the chart centre) where a ray starting at the gold
    // centre, going at `deg`, meets the circle of radius r
    const hitAngle = (deg, r) => {
      const dx = Math.cos(rad(deg));
      const dy = Math.sin(rad(deg));
      const ox = gcx - CX;
      const oy = gcy - CY;
      const b = dx * ox + dy * oy;
      const c = ox * ox + oy * oy - r * r;
      const t = -b + Math.sqrt(Math.max(b * b - c, 0));
      return (Math.atan2(oy + dy * t, ox + dx * t) * 180) / Math.PI;
    };

    const pt = (r, a) =>
      `${(CX + r * Math.cos(rad(a))).toFixed(3)} ${(CY + r * Math.sin(rad(a))).toFixed(3)}`;

    const unwrap = (a0, a1) => {
      let x = a1;
      while (x <= a0) x += 360;
      while (x - a0 > 360) x -= 360;
      return x;
    };

    let rafId = 0;

    order.forEach((i) => {
      const d = items[i];
      const isPulled = i === pulled;
      const tooltip = `${d.category}: ${((d.value / total) * 100).toFixed(1)}%`;

      // ---------- navy ring (the only other slice): cut on gold's edges ----------
      if (!single && !isPulled && rest.length === 1) {
        const EDGE = 0.25; // tiny overlap under the gold, hides the seam
        const startDeg = gEnd - EDGE;
        const endDeg = gStart + 360 + EDGE;

        const o1 = hitAngle(startDeg, NAVY_R);
        const o2 = unwrap(o1, hitAngle(endDeg, NAVY_R));
        const i1 = hitAngle(startDeg, R_IN);
        const i2 = unwrap(i1, hitAngle(endDeg, R_IN));

        const s = chart.createChild(am4core.Sprite);
        s.x = 0;
        s.y = 0;
        s.fill = am4core.color(d.color);
        s.fillOpacity = 1;
        s.strokeOpacity = 0;

        const draw = (p) => {
          const oe = o1 + p * (o2 - o1);
          const ie = i1 + p * (i2 - i1);
          const lo = oe - o1 > 180 ? 1 : 0;
          const li = ie - i1 > 180 ? 1 : 0;
          s.path =
            `M ${pt(NAVY_R, o1)} A ${NAVY_R} ${NAVY_R} 0 ${lo} 1 ${pt(NAVY_R, oe)} ` +
            `L ${pt(R_IN, ie)} A ${R_IN} ${R_IN} 0 ${li} 0 ${pt(R_IN, i1)} Z`;
        };

        const t0 = performance.now();
        const step = (now) => {
          const t = Math.min((now - t0) / SWEEP_MS, 1);
          draw(Math.max(am4core.ease.cubicOut(t), 0.001));
          if (t < 1) rafId = requestAnimationFrame(step);
        };
        draw(0.001);
        rafId = requestAnimationFrame(step);

        s.tooltipText = tooltip;
        if (onSliceClick) {
          s.cursorOverStyle = am4core.MouseCursorStyle.pointer;
          s.events.on("hit", () => onSliceClick(d));
        }
        return;
      }

      // ---------- normal slices ----------
      const s = chart.createChild(am4core.Slice);
      s.fill = am4core.color(d.color);
      s.strokeOpacity = 0;

      let finalArc;

      if (single) {
        s.radius = R;
        s.innerRadius = R_IN;
        s.startAngle = -90;
        finalArc = 359.99;
        s.x = CX;
        s.y = CY;
      } else if (isPulled) {
        s.radius = GOLD_R;
        s.innerRadius = GOLD_IN;
        s.startAngle = starts[i];
        finalArc = Math.min(sweeps[i], 359.99);
        s.x = gcx;
        s.y = gcy;
      } else {
        // 3+ slices fallback
        const tuck = Math.min(TUCK, sweeps[pulled] / 2);
        const extStart = i === rest[0] ? tuck : 0;
        const extEnd = i === rest[rest.length - 1] ? tuck : 0;
        s.radius = R;
        s.innerRadius = R_IN;
        s.startAngle = starts[i] - extStart;
        finalArc = Math.min(sweeps[i] + extStart + extEnd, 359.99);
        s.x = CX;
        s.y = CY;
      }

      s.arc = 0.01;
      s.animate(
        { property: "arc", to: finalArc },
        SWEEP_MS,
        am4core.ease.cubicOut,
      );

      s.tooltipText = tooltip;
      if (onSliceClick) {
        s.cursorOverStyle = am4core.MouseCursorStyle.pointer;
        s.events.on("hit", () => onSliceClick(d));
      }
    });

    // ---- callouts (line + dot on both ends + name) ----
    const callouts = chart.createChild(am4core.Container);
    callouts.isMeasured = false;
    callouts.layout = "absolute";
    callouts.width = W;
    callouts.height = H;
    callouts.x = 0;
    callouts.y = 0;
    callouts.opacity = 0;

    items.forEach((d, i) => {
      const a0 = starts[i];
      const a1 = starts[i] + sweeps[i];
      const isPulled = i === pulled;

      let angle = single ? BIG_ANCHOR : (a0 + a1) / 2;
      const bigAnchor = mirror ? 180 - BIG_ANCHOR : BIG_ANCHOR;
      const pulledAnchor = mirror ? pulledMid - 3.6 : pulledMid + 3.6;
      const anchor = d.anchor ?? (isPulled ? pulledAnchor : bigAnchor);
      if (anchor != null && !single) {
        [-360, 0, 360].forEach((k) => {
          const cand = anchor + k;
          if (cand > a0 + 8 && cand < a1 - 8) angle = cand;
        });
      }

      const lay = d.layout || makeLayout(angle, isPulled);
      const color = am4core.color(d.color);
      const pts = lay.points;

      const line = callouts.createChild(am4core.Polyline);
      line.segments = [pts.map((p) => ({ x: p.x, y: p.y }))];
      line.stroke = color;
      line.strokeWidth = 1;
      line.fillOpacity = 0;

      [pts[0], pts[pts.length - 1]].forEach((p) => {
        const dot = callouts.createChild(am4core.Circle);
        dot.radius = 3.5;
        dot.fill = color;
        dot.strokeOpacity = 0;
        dot.x = p.x;
        dot.y = p.y;
      });

      const label = callouts.createChild(am4core.Label);
      label.text = d.callout ?? d.category;
      label.fill = color;
      label.fontSize = 17;
      label.fontWeight = "500";
      label.fontFamily = FONT;
      label.padding(0, 0, 0, 0);
      label.x = lay.text.x;
      label.y = lay.text.y;
      label.horizontalCenter =
        lay.text.align === "left"
          ? "left"
          : lay.text.align === "right"
            ? "right"
            : "middle";
      label.verticalCenter = "middle";
    });

    chart.animate({ property: "opacity", to: 1 }, 500);

    const calloutTimer = setTimeout(() => {
      if (!callouts.isDisposed()) {
        callouts.animate({ property: "opacity", to: 1 }, CALLOUT_FADE_MS);
      }
    }, CALLOUT_DELAY_MS);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(calloutTimer);
      ro.disconnect();
      chart.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataKey]);

  const total = data.reduce((s, d) => s + (Number(d.value) || 0), 0) || 1;
  const ariaLabel =
    "Donut chart: " +
    data
      .map(
        (d) =>
          `${d.category} ${(((Number(d.value) || 0) / total) * 100).toFixed(1)}%`,
      )
      .join(", ");

  return (
    <div
      ref={boxRef}
      role="img"
      aria-label={ariaLabel}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${W} / ${H}`,
        overflow: "hidden",
      }}
    >
      <div
        ref={divRef}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: H,
          transformOrigin: "0 0",
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// FilterDropdown
// ─────────────────────────────────────────────────────────────
export function FilterDropdown({
  options = [],
  value,
  onChange,
  minWidth = 170,
}) {
  const [anchor, setAnchor] = useState(null);
  const open = Boolean(anchor);
  const current = options.find((o) => o.value === value) ?? options[0];

  const select = (option) => {
    setAnchor(null);
    if (option.value !== current?.value) onChange?.(option);
  };

  return (
    <>
      <Button
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-haspopup="listbox"
        aria-expanded={open}
        endIcon={
          <svg
            width="11"
            height="7"
            viewBox="0 0 11 7"
            aria-hidden="true"
            style={{
              transform: open ? "rotate(180deg)" : "none",
              transition: "transform .15s",
            }}
          >
            <path
              d="M1 1l4.5 4.5L10 1"
              fill="none"
              stroke="#fff"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        sx={{
          bgcolor: NAVY,
          color: "#fff",
          textTransform: "none",
          fontWeight: 500,
          fontSize: 14,
          borderRadius: "8px",
          px: 2.5,
          py: 1.1,
          minWidth,
          justifyContent: "space-between",
          boxShadow: "0 6px 14px rgba(0,9,74,0.28)",
          "&:hover": { bgcolor: NAVY, opacity: 0.94 },
        }}
      >
        {current?.label}
      </Button>

      <Menu
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              minWidth,
              maxHeight: 320,
              borderRadius: "10px",
              boxShadow: "0 10px 30px rgba(16,24,40,0.16)",
            },
          },
        }}
      >
        {options.map((o) => {
          const active = o.value === current?.value;
          return (
            <MenuItem
              key={o.value}
              selected={active}
              onClick={() => select(o)}
              sx={{
                fontSize: 14,
                color: active ? NAVY : TEXT,
                fontWeight: active ? 700 : 400,
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              {o.label}
              {active && (
                <svg
                  width="12"
                  height="9"
                  viewBox="0 0 12 9"
                  aria-hidden="true"
                >
                  <path
                    d="M1 4.5l3.5 3.5L11 1"
                    fill="none"
                    stroke={NAVY}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
}

const DEFAULT_RANGES = [
  { label: "Last 3 month", months: 3 },
  { label: "Last 5 month", months: 5 },
  { label: "Last 6 month", months: 6 },
  { label: "Last 12 month", months: 12 },
];

const ALL_MONTHS = "all";

const arrow = (d) =>
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='9' height='9'><path d='${d}' fill='%2300094a'/></svg>")`;

const toNumber = (value) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  const parsed = Number(String(value ?? "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

// How many months does a range mean?
// Reads `months` / `value` first, then falls back to the number in the label
// ("Last 5 month" -> 5). Returns 0 when nothing can be read (= show all).
const getMonthCount = (r) => {
  const direct = Number(r?.months ?? r?.value);
  if (Number.isFinite(direct) && direct > 0) return direct;
  const fromLabel = Number(String(r?.label ?? "").match(/\d+/)?.[0]);
  return Number.isFinite(fromLabel) && fromLabel > 0 ? fromLabel : 0;
};

// first non-empty key wins, so API field names never silently become 0
const pick = (obj, keys) => {
  for (const k of keys) {
    if (obj?.[k] !== undefined && obj?.[k] !== null && obj?.[k] !== "") {
      return obj[k];
    }
  }
  return 0;
};
const getArrear = (m) =>
  pick(m, ["arrear", "arrears", "pending", "arrearAmount", "arrear_amount"]);
const getCollection = (m) =>
  pick(m, [
    "collection",
    "collections",
    "collected",
    "collectionAmount",
    "collection_amount",
  ]);

const chipText = (value) =>
  typeof value === "number" ? `${value}L` : (value ?? "0L");

const formatAmount = (value) => `₹${Number(value.toFixed(2))}L`;

const Chip = ({ children, color }) => (
  <Box
    sx={{
      px: 1.25,
      py: 0.5,
      borderRadius: "7px",
      bgcolor: "#eef0fb",
      color,
      fontSize: 14,
      fontWeight: 700,
      lineHeight: 1.4,
    }}
  >
    {children}
  </Box>
);

// ─────────────────────────────────────────────────────────────
// CollectionArrearsCard
//   • Range dropdown  -> keeps the latest N months
//   • Month dropdown  -> "All months" or one single month
//   • Month cards     -> click = same as choosing that month
// The donut always follows the selected month(s).
// ─────────────────────────────────────────────────────────────
export function CollectionArrearsCard({
  title = "",
  months = [],
  ranges = DEFAULT_RANGES,
  defaultRange,
  defaultMonth, // optional month label to preselect, e.g. "Jan"
  onRangeChange,
  onMonthChange,
  formatValue = formatAmount,
  showLegend = true,
  bare = false,
  collectionPercent = 80, // gold = pct, navy = 100 - pct (80 -> 80% / 20%)
  swapValues = false, // true: gold takes the ARREAR sum, navy the COLLECTION sum
}) {
  const safeMonths = Array.isArray(months) ? months : [];
  const safeRanges = Array.isArray(ranges) ? ranges : [];

  const initialRange =
    safeRanges.find((r) => r.label === defaultRange) ??
    safeRanges[1] ??
    safeRanges[0];

  const [selected, setSelected] = useState(initialRange?.label ?? "");
  const [activeIndex, setActiveIndex] = useState(() => {
    if (!defaultMonth) return null;
    const idx = safeMonths.findIndex((m) => m.label === defaultMonth);
    return idx >= 0 ? idx : null;
  });

  const range = safeRanges.find((r) => r.label === selected) ?? safeRanges[0];

  // keep only the latest N months of the selected range
  const monthCount = getMonthCount(range);
  const visibleMonths =
    monthCount > 0 ? safeMonths.slice(-monthCount) : safeMonths;

  // guard: index may fall outside the list when the range shrinks
  const safeIndex =
    activeIndex !== null && activeIndex < visibleMonths.length
      ? activeIndex
      : null;

  const activeMonth = safeIndex !== null ? visibleMonths[safeIndex] : undefined;
  const sourceMonths = activeMonth ? [activeMonth] : visibleMonths;

  const monthsArrear = sourceMonths.reduce(
    (total, month) => total + toNumber(getArrear(month)),
    0,
  );
  const monthsCollection = sourceMonths.reduce(
    (total, month) => total + toNumber(getCollection(month)),
    0,
  );
  const monthsTotal = monthsArrear + monthsCollection;

  const pct = Number(collectionPercent);
  // collectionPercent (0-100) drives the chart only when you pass it:
  // gold = pct, navy = 100 - pct. Otherwise the selected months are summed.
  const usePercent =
    collectionPercent !== undefined &&
    collectionPercent !== null &&
    collectionPercent !== "" &&
    Number.isFinite(pct) &&
    pct >= 0 &&
    pct <= 100;

  const goldSum = swapValues ? monthsArrear : monthsCollection;
  const navySum = swapValues ? monthsCollection : monthsArrear;

  const collectionTotal = usePercent ? pct : goldSum; // gold slice
  const arrearTotal = usePercent ? Number((100 - pct).toFixed(2)) : navySum; // navy slice

  const grandTotal = arrearTotal + collectionTotal;
  const hasData = grandTotal > 0;
  const percentOf = (v) => (grandTotal ? (v / grandTotal) * 100 : 0);

  const chartData = [
    {
      category: "Collection",
      callout: "Collection",
      value: collectionTotal,
      color: GOLD,
    },
    {
      category: "Arrear",
      callout: "Arrear",
      value: arrearTotal,
      color: NAVY,
    },
  ];

  // rebuild the donut whenever range, month OR any value changes
  const chartKey = JSON.stringify({
    range: range?.label,
    count: sourceMonths.length,
    month: safeIndex,
    values: chartData.map((d) => d.value),
  });

  // legend: highest value first
  const legendData = [...chartData].sort((a, b) => b.value - a.value);

  const rangeOptions = safeRanges.map((r) => ({
    label: r.label,
    value: r.label,
  }));

  const monthOptions = [
    { label: "All months", value: ALL_MONTHS },
    ...visibleMonths.map((m, i) => ({ label: m.label, value: String(i) })),
  ];

  const handleRangeChange = (option) => {
    const next = safeRanges.find((r) => r.label === option.value);
    if (!next) return;
    setSelected(next.label);
    setActiveIndex(null); // new range -> back to "all months"
    onRangeChange?.(next);
  };

  const handleMonthSelect = (index) => {
    setActiveIndex(index);
    onMonthChange?.(index === null ? null : visibleMonths[index]);
  };

  const handleMonthClick = (index) =>
    handleMonthSelect(safeIndex === index ? null : index);

  const content = (
    <>
      {/* FILTERS: month + range */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          flexWrap: "wrap",
          gap: 1.5,
        }}
      >
        <FilterDropdown
          options={monthOptions}
          value={safeIndex === null ? ALL_MONTHS : String(safeIndex)}
          onChange={(o) =>
            handleMonthSelect(o.value === ALL_MONTHS ? null : Number(o.value))
          }
          minWidth={150}
        />
        <FilterDropdown
          options={rangeOptions}
          value={range?.label}
          onChange={handleRangeChange}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          py: 2,
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 460 }}>
          {hasData ? (
            <>
              <DonutChart key={chartKey} data={chartData} />
            </>
          ) : (
            <Typography sx={{ py: 8, textAlign: "center", color: TEXT }}>
              No data for this period
            </Typography>
          )}
        </Box>

        {showLegend && hasData && (
          <Stack spacing={1.75}>
            {legendData.map((item) => (
              <Box
                key={item.category}
                sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    bgcolor: item.color,
                    flexShrink: 0,
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 400,
                    color: TEXT,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.category} -{" "}
                  {usePercent
                    ? `${Number(item.value.toFixed(2))}%`
                    : `${formatValue(item.value)} (${percentOf(item.value).toFixed(1)}%)`}
                </Typography>
              </Box>
            ))}
          </Stack>
        )}
      </Box>

      {/* MONTH STRIP */}
      {visibleMonths.length > 0 && (
        <Box
          sx={{
            display: "flex",
            gap: 1.5,
            overflowX: "auto",
            mt: 1,
            pb: 1.5,
            "&::-webkit-scrollbar": { height: 16 },
            "&::-webkit-scrollbar-track": {
              bgcolor: "#fff",
              border: "1px solid #d9dce5",
              borderRadius: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: NAVY,
              borderRadius: "8px",
              border: "3px solid #fff",
            },
            "&::-webkit-scrollbar-button:single-button": {
              display: "block",
              width: 16,
              height: 16,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              backgroundSize: "9px 9px",
            },
            "&::-webkit-scrollbar-button:single-button:horizontal:decrement": {
              backgroundImage: arrow("M0 4.5l8-4.5v9z"),
            },
            "&::-webkit-scrollbar-button:single-button:horizontal:increment": {
              backgroundImage: arrow("M9 4.5L1 0v9z"),
            },
          }}
        >
          {visibleMonths.map((month, index) => {
            const active = index === safeIndex;
            return (
              <Box
                key={`${month.label}-${index}`}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onClick={() => handleMonthClick(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleMonthClick(index);
                  }
                }}
                sx={{
                  flex: "0 0 auto",
                  minWidth: 118,
                  cursor: "pointer",
                  border: active ? `1.5px solid ${NAVY}` : "1px solid #e2e5ec",
                  bgcolor: active ? "#f5f6ff" : "#fff",
                  borderRadius: "12px",
                  px: 1.75,
                  py: 1.5,
                  transition: "all .15s",
                  "&:hover": { borderColor: NAVY },
                }}
              >
                <Typography sx={{ fontSize: 16, color: TEXT, mb: 1 }}>
                  {month.label}
                </Typography>
                <Box sx={{ display: "flex", gap: 1.25 }}>
                  <Chip color={NAVY}>{chipText(getArrear(month))}</Chip>
                  <Chip color={GOLD}>{chipText(getCollection(month))}</Chip>
                </Box>
              </Box>
            );
          })}
        </Box>
      )}
    </>
  );

  if (bare) return <Box>{content}</Box>;

  return (
    <Box>
      <Typography
        sx={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 700,
          fontSize: 20,
          color: "#1f2340",
          mb: 1.5,
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          bgcolor: "#fff",
          borderRadius: "14px",
          border: "1px solid #eef0f4",
          boxShadow: "0 1px 3px rgba(16,24,40,0.06)",
          p: 2.5,
        }}
      >
        {content}
      </Box>
    </Box>
  );
}

export default DonutChart;

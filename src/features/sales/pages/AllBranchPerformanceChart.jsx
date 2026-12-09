import { useCallback, useEffect, useRef, useState } from "react";

/* ---------- design tokens (taken from the screenshot) ---------- */
const COLORS = {
  target: "#000A4B",
  achievements: "#ECC17F",
  remaining: "#ECEEF9",
  trackBorder: "#E6E8F0",
  text: "#2B2F42",
};

// top -> bottom order of the stacked segments
const SERIES = [
  { key: "target", label: "Target", textColor: "#FFFFFF" },
  { key: "achievements", label: "Achievements", textColor: COLORS.text },
  { key: "remaining", label: "Remaining", textColor: COLORS.text },
];

// same data as the screenshot: 8 branches, 85% / 45% / 40%
const DEFAULT_DATA = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: "Chennai",
  target: 85,
  achievements: 45,
  remaining: 40,
}));

const BAR_W = 55;
const BAR_GAP = 39;

/* ---------- one stacked column ---------- */
const StackedBar = ({ item, plotH }) => (
  <div
    style={{
      width: BAR_W,
      height: plotH,
      display: "flex",
      flexDirection: "column",
      borderRadius: 16,
      overflow: "hidden",
      flexShrink: 0,
    }}
  >
    {SERIES.map((s) => (
      <div
        key={s.key}
        style={{
          flex: 1,
          background: COLORS[s.key],
          color: s.textColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        {item[s.key]}%
      </div>
    ))}
  </div>
);

/* ---------- main chart ---------- */
const AllBranchPerformanceChart = ({
  data = DEFAULT_DATA,
  height = 420,
  width = "100%",
}) => {
  const scrollRef = useRef(null);
  const trackRef = useRef(null);
  const [thumb, setThumb] = useState({ w: 1, l: 0 });

  // plot area = total height minus names, legend and scrollbar rows
  const plotH = Math.max(150, height - 150);

  const sync = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !el.scrollWidth) return;
    setThumb({
      w: Math.min(1, el.clientWidth / el.scrollWidth),
      l: el.scrollLeft / el.scrollWidth,
    });
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync, data]);

  const scrollByStep = (dir) =>
    scrollRef.current?.scrollBy({ left: dir * 160, behavior: "smooth" });

  // drag the custom scrollbar thumb
  const onThumbDown = (e) => {
    e.preventDefault();
    const el = scrollRef.current;
    const trackW = trackRef.current.clientWidth;
    const startX = e.clientX;
    const startScroll = el.scrollLeft;

    const move = (ev) => {
      el.scrollLeft =
        startScroll + ((ev.clientX - startX) / trackW) * el.scrollWidth;
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const arrowStyle = (dir) => ({
    width: 0,
    height: 0,
    border: "none",
    padding: 0,
    background: "none",
    cursor: "pointer",
    borderTop: "5px solid transparent",
    borderBottom: "5px solid transparent",
    [dir < 0 ? "borderRight" : "borderLeft"]: `9px solid ${COLORS.target}`,
  });

  return (
    <div
      style={{
        width,
        height,
        boxSizing: "border-box",
        fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
        color: COLORS.text,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`.abp-scroll::-webkit-scrollbar{display:none}`}</style>

      {/* bars */}
      <div
        ref={scrollRef}
        className="abp-scroll"
        onScroll={sync}
        style={{
          overflowX: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: BAR_GAP,
            width: "max-content",
            padding: "0 2px",
          }}
        >
          {data.map((d) => (
            <div
              key={d.id ?? d.name}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <StackedBar item={d} plotH={plotH} />
              <div
                style={{
                  marginTop: 12,
                  fontSize: 16,
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                {d.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* legend */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 22,
          marginTop: 26,
          fontSize: 16,
          fontWeight: 500,
        }}
      >
        {SERIES.map((s) => (
          <span
            key={s.key}
            style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: COLORS[s.key],
              }}
            />
            {s.label}
          </span>
        ))}
      </div>

      {/* custom scrollbar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 26,
        }}
      >
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scrollByStep(-1)}
          style={arrowStyle(-1)}
        />
        <div
          ref={trackRef}
          style={{
            position: "relative",
            flex: 1,
            height: 14,
            borderRadius: 7,
            background: "#fff",
            border: `1px solid ${COLORS.trackBorder}`,
            boxSizing: "border-box",
          }}
        >
          <div
            onPointerDown={onThumbDown}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${thumb.l * 100}%`,
              width: `${thumb.w * 100}%`,
              borderRadius: 7,
              background: COLORS.target,
              cursor: "grab",
              touchAction: "none",
            }}
          />
        </div>
        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scrollByStep(1)}
          style={arrowStyle(1)}
        />
      </div>
    </div>
  );
};

export default AllBranchPerformanceChart;

/* ---------- usage ----------
import AllBranchPerformanceChart from "./AllBranchPerformanceChart";

<ReportPanel title="All Branch Performance">
  <AllBranchPerformanceChart height={420} />
</ReportPanel>

// with your own data:
<AllBranchPerformanceChart
  data={[
    { id: 1, name: "Chennai", target: 85, achievements: 45, remaining: 40 },
    ...
  ]}
/>
*/

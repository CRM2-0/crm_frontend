import { useCallback, useEffect, useRef, useState } from "react";

/* ---------- design tokens (taken from the screenshot) ---------- */
const COLORS = {
  target: "#000A4B",
  achievements: "#ECC17F",
  remaining: "#ECEEF9",
  trackBorder: "#E6E8F0",
  text: "#2B2F42",
};

const SERIES = [
  { key: "target", label: "Target" },
  { key: "achievements", label: "Achievements" },
  { key: "remaining", label: "Remaining" },
];

// same data as the screenshot: 5 canvassers, 85% / 45% / 40%
const DEFAULT_DATA = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: "A.Arun",
  target: 85,
  achievements: 45,
  remaining: 40,
}));

const BAR_W = 38;
const BAR_GAP = 5;
const GROUP_GAP = 36;
const LABEL_H = 38; // space for the % label inside each track

/* ---------- single pill bar ---------- */
const Bar = ({ value, color, maxFillH }) => {
  const fillH = Math.max(0, Math.min(100, value)) * (maxFillH / 100);
  return (
    <div
      style={{
        width: BAR_W,
        height: fillH + LABEL_H,
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        border: `1px solid ${COLORS.trackBorder}`,
        borderRadius: 14,
        overflow: "hidden",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 4,
          fontSize: 13,
          fontWeight: 600,
          color: COLORS.text,
        }}
      >
        {value}%
      </div>
      <div
        style={{
          height: fillH,
          background: color,
          borderRadius: 12,
          margin: "0 -1px -1px",
        }}
      />
    </div>
  );
};

/* ---------- main chart ---------- */
const CanvasserTargetChart = ({
  data = DEFAULT_DATA,
  height = 314,
  width = "100%",
}) => {
  const scrollRef = useRef(null);
  const trackRef = useRef(null);
  const [thumb, setThumb] = useState({ w: 1, l: 0 });

  // plot area = total height minus names, legend and scrollbar rows
  const plotH = Math.max(120, height - 150);
  const maxFillH = plotH - LABEL_H;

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
      <style>{`.ctc-scroll::-webkit-scrollbar{display:none}`}</style>

      {/* bars */}
      <div
        ref={scrollRef}
        className="ctc-scroll"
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
            gap: GROUP_GAP,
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
              <div
                style={{
                  height: plotH,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: BAR_GAP,
                }}
              >
                {SERIES.map((s) => (
                  <Bar
                    key={s.key}
                    value={d[s.key]}
                    color={COLORS[s.key]}
                    maxFillH={maxFillH}
                  />
                ))}
              </div>
              <div style={{ marginTop: 14, fontSize: 16, fontWeight: 600 }}>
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
          marginTop: 22,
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
          marginTop: 22,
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

export default CanvasserTargetChart;

/* ---------- usage ----------
import CanvasserTargetChart from "./CanvasserTargetChart";

<ReportPanel title="Canvassers target VS achievements">
  <CanvasserTargetChart height={314} width={662} />
</ReportPanel>

// with your own data:
<CanvasserTargetChart
  data={[
    { id: 1, name: "A.Arun", target: 85, achievements: 45, remaining: 40 },
    ...
  ]}
/>
*/

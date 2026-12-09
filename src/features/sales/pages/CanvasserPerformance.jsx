import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";

const SERIES = [
  { key: "calls", label: "Calls", color: "#00094a" },
  { key: "visits", label: "Visits", color: "#ecc07c" },
  { key: "applications", label: "Applications", color: "#25845A" },
  { key: "cancel", label: "Cancel", color: "#cf2a27" },
];

const MAX = 70;
const MIN_PCT = 55; // bar baseline so short bars stay visible (set 0 for true proportions)

const pctOf = (v) => MIN_PCT + (v / MAX) * (100 - MIN_PCT);

/* ---------- custom scrollbar (navy thumb + arrows) ---------- */
function CustomScrollbar({ scrollRef }) {
  const trackRef = useRef(null);
  const drag = useRef(null);
  const [thumb, setThumb] = useState({ h: 0, top: 0, visible: false });

  const update = useCallback(() => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const trackH = track.clientHeight;
    if (scrollHeight <= clientHeight) {
      setThumb({ h: 0, top: 0, visible: false });
      return;
    }
    const h = Math.max(36, (clientHeight / scrollHeight) * trackH);
    const top = (scrollTop / (scrollHeight - clientHeight)) * (trackH - h);
    setThumb({ h, top, visible: true });
  }, [scrollRef]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scrollRef, update]);

  const onPointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      startY: e.clientY,
      startScroll: scrollRef.current.scrollTop,
    };
  };

  const onPointerMove = (e) => {
    if (!drag.current) return;
    const el = scrollRef.current;
    const trackH = trackRef.current.clientHeight;
    const ratio = (el.scrollHeight - el.clientHeight) / (trackH - thumb.h || 1);
    el.scrollTop =
      drag.current.startScroll + (e.clientY - drag.current.startY) * ratio;
  };

  const onPointerUp = () => (drag.current = null);

  const nudge = (dir) =>
    scrollRef.current?.scrollBy({ top: dir * 80, behavior: "smooth" });

  const arrow = (dir) => (
    <Box
      onClick={() => nudge(dir)}
      sx={{
        width: 0,
        height: 0,
        cursor: "pointer",
        mx: "auto",
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        ...(dir < 0
          ? { borderBottom: "7px solid #00094a" }
          : { borderTop: "7px solid #00094a" }),
      }}
    />
  );

  return (
    <Box
      sx={{
        width: 14,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        gap: "4px",
        flexShrink: 0,
      }}
    >
      {arrow(-1)}
      <Box
        ref={trackRef}
        sx={{
          flex: 1,
          position: "relative",
          bgcolor: "#f4f5f8",
          border: "1px solid #eceef3",
          borderRadius: "10px",
        }}
      >
        {thumb.visible && (
          <Box
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            sx={{
              position: "absolute",
              left: -1,
              right: -1,
              top: thumb.top,
              height: thumb.h,
              bgcolor: "#00094a",
              borderRadius: "10px",
              cursor: "grab",
              touchAction: "none",
            }}
          />
        )}
      </Box>
      {arrow(1)}
    </Box>
  );
}

/* ---------- one bar row ---------- */
function Bar({ value, color }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Box
        sx={{
          width: `calc((100% - 34px) * ${pctOf(value) / 100})`,
          height: 9,
          bgcolor: color,
          borderRadius: "5px",
          flexShrink: 0,
        }}
      />
      <Typography
        sx={{ ml: "8px", fontSize: 12, fontWeight: 700, color, lineHeight: 1 }}
      >
        {value}
      </Typography>
    </Box>
  );
}

/* ---------- main component ---------- */
export default function CanvasserPerformance({ data, height = 640 }) {
  const scrollRef = useRef(null);

  return (
    <Box>
      {/* Legend */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          columnGap: "12px",
          rowGap: "6px",
          mb: "18px",
          px: "4px",
        }}
      >
        {SERIES.map((s) => (
          <Box
            key={s.key}
            sx={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <Box
              sx={{
                width: 10,
                height: 10,
                bgcolor: s.color,
                borderRadius: "2px",
              }}
            />
            <Typography sx={{ fontSize: 13, color: "#00094a" }}>
              {s.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* List + scrollbar */}
      <Box sx={{ display: "flex", gap: "16px", height }}>
        <Box
          ref={scrollRef}
          sx={{
            flex: 1,
            overflowY: "scroll",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {data.map((row, i) => (
            <Box
              key={i}
              sx={{
                display: "grid",
                gridTemplateColumns: "72px 1fr",
                alignItems: "center",
                columnGap: "10px",
                py: "10px",
              }}
            >
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#3a3f55",
                  textAlign: "center",
                }}
              >
                {row.name}
              </Typography>

              <Box
                sx={{ display: "flex", flexDirection: "column", gap: "3px" }}
              >
                {SERIES.map((s) => (
                  <Bar key={s.key} value={row[s.key]} color={s.color} />
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        <CustomScrollbar scrollRef={scrollRef} />
      </Box>
    </Box>
  );
}

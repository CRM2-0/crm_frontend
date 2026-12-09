import { Box, Typography, Tooltip } from "@mui/material";

const yTicks = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0];
const chartMax = 100;

export default function BranchArrearsChart({ items = [] }) {
  return (
    <Box
      className="min-w-0 pt-1"
      sx={{ minWidth: `${Math.max(items.length * 64, 320)}px` }}
    >
      <Box className="grid grid-cols-[38px_minmax(0,1fr)] gap-2">
        <Box className="relative h-[350px]">
          {yTicks.map((tick) => (
            <Typography
              key={tick}
              sx={{
                position: "absolute",
                top: `${100 - (tick / chartMax) * 100}%`,
                right: 0,
                transform: "translateY(-50%)",
                color: "#343A46",
                fontSize: 12,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              ₹{tick} L
            </Typography>
          ))}
        </Box>
        <Box className="min-w-0">
          <Box className="relative h-[350px] border-b border-l border-[#EDC27F]">
            {yTicks.map((tick) => (
              <Box
                key={`grid-y-${tick}`}
                sx={{
                  position: "absolute",
                  top: `${100 - (tick / chartMax) * 100}%`,
                  left: 0,
                  right: 0,
                  borderTop: "1px dashed #EDC27F",
                }}
              />
            ))}
            {Array.from(
              { length: Math.max(items.length - 1, 0) },
              (_, index) => (
                <Box
                  key={`grid-x-${index}`}
                  sx={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${((index + 1) / items.length) * 100}%`,
                    borderLeft: "1px dashed #EDC27F",
                  }}
                />
              ),
            )}
            {items.map((item, index) => {
              const value = Math.max(
                0,
                Math.min(chartMax, Number(item.value) || 0),
              );
              return (
                <Tooltip
                  key={item.id ?? `${item.label}-${index}`}
                  title={
                    <Box>
                      <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
                        {item.label}
                      </Typography>
                      <Typography sx={{ fontSize: 12 }}>
                        Arrears: ₹{value} Lakhs
                      </Typography>
                    </Box>
                  }
                  arrow
                  placement="top"
                >
                  <Box
                    key={item.id ?? `${item.label}-${index}`}
                    sx={{
                      position: "absolute",
                      left: `${((index + 0.5) / items.length) * 100}%`,
                      bottom: `${(value / chartMax) * 100}%`,
                      width: { xs: 20, sm: 28 },
                      height: 6,
                      transform: "translate(-50%, 50%)",
                      bgcolor: "#000A49",
                    }}
                  />
                </Tooltip>
              );
            })}
          </Box>
          <Box
            className="grid pt-1"
            sx={{
              gridTemplateColumns: `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))`,
            }}
          >
            {items.map((item, index) => (
              <Typography
                key={item.id ?? `${item.label}-label-${index}`}
                sx={{
                  overflow: "hidden",
                  color: "#343A46",
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: 1.2,
                  textAlign: "center",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

import { Box, Pagination, PaginationItem } from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

/** Custom pagination matching the CRM design */
export default function PageNumberPagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const count = Math.max(1, Number(totalPages) || 1);

  const page = Math.min(Math.max(1, Number(currentPage) || 1), count);

  if (count <= 1) return null;

  return (
    <Box
      component="nav"
      aria-label="Pagination"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        mt: 3,
        mb: 1,
      }}
    >
      <Pagination
        count={count}
        page={page}
        onChange={(_, nextPage) => onPageChange?.(nextPage)}
        boundaryCount={1}
        siblingCount={1}
        shape="rounded"
        size="large"
        renderItem={(item) => (
          <PaginationItem
            {...item}
            slots={{
              previous: ChevronLeftRoundedIcon,
              next: ChevronRightRoundedIcon,
            }}
          />
        )}
        sx={{
          "& .MuiPagination-ul": {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            flexWrap: "nowrap",
          },

          "& .MuiPaginationItem-root": {
            width: "32px",
            height: "32px",
            minWidth: "32px",
            margin: 0,
            borderRadius: "8px",
            border: "1.5px solid #E3E6EC",
            backgroundColor: "#FFFFFF",
            color: "#343A46",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            fontWeight: 500,
            boxShadow: "0px 2px 8px 0px rgba(0, 0, 0, 0.06)",
            transition: "all 0.2s ease",

            "&:hover": {
              backgroundColor: "#F1F3F9",
              borderColor: "#B9C0CC",
            },
          },

          // Active page
          "& .MuiPaginationItem-root.Mui-selected": {
            backgroundColor: "#000A49",
            color: "#FFFFFF",
            borderColor: "#000A49",
            fontWeight: 500,

            "&:hover": {
              backgroundColor: "#000A49",
            },
          },

          // Previous and next buttons
          "& .MuiPaginationItem-previousNext": {
            width: "32px",
            height: "32px",
            minWidth: "32px",
            borderRadius: "8px",
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #E3E6EC",
            color: "#000A49",

            "& svg": {
              fontSize: "25px",
            },

            "&:hover": {
              backgroundColor: "#F1F3F9",
            },

            "&.Mui-disabled": {
              opacity: 0.5,
              backgroundColor: "#FFFFFF",
              borderColor: "#B9C0CC",
            },
          },

          // Three dots
          "& .MuiPaginationItem-ellipsis": {
            width: "24px",
            minWidth: "24px",
            fontSize: "16px",
            color: "#343A46",
            border: "none",
            backgroundColor: "transparent",
            pointerEvents: "none",
          },
        }}
      />
    </Box>
  );
}

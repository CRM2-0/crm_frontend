import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

import PageNumberPagination from "./PageNumberPagination";
import TableState from "./TableState";

export default function CommonDataTable({
  columns,
  data = [],
  initialDataCount = data.length,
  page = 1,
  pageSize = 5,
  onPageChange,
  loading = false,
  error,
  serverSide = false,
  emptyMessage,
  emptyState = "no-data",
  minWidth = 720,
  onRowClick,
}) {
  const totalPages = Math.max(1, Math.ceil(initialDataCount / pageSize));

  const visibleRows = serverSide
    ? data
    : data.slice((page - 1) * pageSize, page * pageSize);

  const headerCellStyle = {
    color: "#000A49",
    fontSize: "14px",
    fontWeight: 600,
    fontFamily: "Inter, sans-serif",
    whiteSpace: "nowrap",
    padding: "10px 12px",
    borderBottom: "none",
    backgroundColor: "#FFFFFF",
  };

  const bodyCellStyle = {
    fontSize: "14px",
    fontWeight: 500,
    fontFamily: "Inter, sans-serif",
    color: "#343A46",
    padding: "10px 12px",
    height: "50px",
    whiteSpace: "nowrap",
    borderTop: "1px solid #E3E6EC",
    borderBottom: "1px solid #E3E6EC",
    backgroundColor: "#FFFFFF",
  };

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "100%",
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border: "none",
          borderRadius: 0,
          boxShadow: "none",
        }}
      >
        <div className="table-scroll">
          <Table
            size="small"
            aria-label="Data table"
            sx={{
              minWidth,
              borderCollapse: "separate",
              borderSpacing: "0 7px",

              "& .MuiTableCell-root": {
                boxSizing: "border-box",
              },
            }}
          >
            {/* Table Header */}
            <TableHead>
              <TableRow
                sx={{
                  "& th": {
                    ...headerCellStyle,
                  },
                }}
              >
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    // align={column.align || "left"}
                    sx={headerCellStyle}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {(loading || error || visibleRows.length === 0) && (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    align="center"
                    sx={{
                      border: "none",
                      padding: 0,
                    }}
                  >
                    <TableState
                      variant={
                        loading ? "loading" : error ? "error" : emptyState
                      }
                      description={
                        error ||
                        (emptyState === "no-results" ? undefined : emptyMessage)
                      }
                    />
                  </TableCell>
                </TableRow>
              )}

              {!loading &&
                !error &&
                visibleRows.map((row, rowIndex) => (
                  <TableRow
                    key={row.id ?? rowIndex}
                    hover
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    onKeyDown={
                      onRowClick
                        ? (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              onRowClick(row);
                            }
                          }
                        : undefined
                    }
                    tabIndex={onRowClick ? 0 : undefined}
                    role={onRowClick ? "button" : undefined}
                    sx={{
                      cursor: onRowClick ? "pointer" : "default",

                      "& td": {
                        ...bodyCellStyle,
                      },

                      // First column rounded left side
                      "& td:first-of-type": {
                        borderLeft: "1px solid #E8E9ED",
                        borderTopLeftRadius: "6px",
                        borderBottomLeftRadius: "6px",
                      },

                      // Last column rounded right side
                      "& td:last-of-type": {
                        borderRight: "1px solid #E8E9ED",
                        borderTopRightRadius: "6px",
                        borderBottomRightRadius: "6px",
                      },

                      // Hover effect
                      "&:hover td": {
                        backgroundColor: "#F8FAFF",
                      },

                      "&:focus-visible": {
                        outline: "2px solid #101B45",
                        outlineOffset: "-2px",
                      },
                    }}
                  >
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        align={column.align || "left"}
                      >
                        {column.render
                          ? column.render(row, rowIndex)
                          : (row[column.key] ?? "—")}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
      </Paper>

      {/* Pagination */}
      {initialDataCount > 0 && (
        <PageNumberPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}

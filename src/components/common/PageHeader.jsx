import { Box, Breadcrumbs, Typography } from "@mui/material";
import HeaderActions from "@/components/layout/HeaderActions";
import { Link, useLocation } from "react-router-dom";

export default function PageHeader({
  title,
  action,
  showHeaderActions = false,
  breadcrumbs,
}) {
  const location = useLocation();
  const resolvedBreadcrumbs =
    breadcrumbs ??
    (location.pathname === "/customer-360/family-chit"
      ? [
          { label: "Customer 360° View", to: "/customer-360" },
          { label: "Family Chit" },
        ]
      : []);
  return (
    <Box className="mb-2 flex flex-wrap items-center justify-between gap-3">
      <Box className="min-w-0">
        {resolvedBreadcrumbs.length > 0 && (
          <Breadcrumbs aria-label="Breadcrumb" separator="›" sx={{ mb: 1 }}>
            {resolvedBreadcrumbs.map((crumb, index) =>
              crumb.to ? (
                <Link
                  key={crumb.label}
                  to={crumb.to}
                  className="font-serif font-regular text-sm text-section_head"
                >
                  {crumb.label}
                </Link>
              ) : (
                <h1
                  key={`${crumb.label}-${index}`}
                  className="font-serif font-bold text-sm text-section_head"
                >
                  {crumb.label}
                </h1>
              ),
            )}
          </Breadcrumbs>
        )}
        <h1 className="font-serif text-2xl font-bold text-primary">{title}</h1>
      </Box>
      <Box className="flex items-center gap-2">
        {action}
        {showHeaderActions && <HeaderActions />}
      </Box>
    </Box>
  );
}

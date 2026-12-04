import { NavLink } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { navigationItems } from "@/constants/navigation";
import logoutIcon from "../../assets/icons/Vector (2).svg";
import logoIcon from "../../assets/icons/Logo.svg";
const expandedWidth = 210;

function NavigationItem({ label, path, Icon, onNavigate }) {
  const button = (
    <ListItemButton
      component={NavLink}
      to={path}
      onClick={onNavigate}
      end={path === "/"}
      aria-label={label}
      className="sidebar-item mb-1 min-h-10 justify-start rounded-md p-2.5"
      sx={{
        color: "#fff",
        borderRadius: "5px",
        padding: "8px",
        marginTop: "8px",
        gap: "8px",
        "&.active, &.Mui-focusVisible": {
          bgcolor: "#efbd72",
          color: "#000A49",
          "& .sidebar-img": {
            filter:
              "brightness(0) saturate(100%) invert(38%) sepia(96%) saturate(619%) hue-rotate(193deg) brightness(35%) contrast(137%)",
          },
        },
        "&:hover": { bgcolor: "rgba(255,255,255,0.12)" },
        "&.active:hover": { bgcolor: "#efbd72" },
      }}
    >
      <ListItemIcon
        className="sidebar-icon"
        sx={{ minWidth: 30, color: "inherit" }}
      >
        <img src={Icon} className="sidebar-img" width={22} height={22} alt="" />
      </ListItemIcon>
      <ListItemText
        className="sidebar-label"
        primary={label}
        primaryTypographyProps={{
          fontSize: 13,
          fontWeight: 600,
          lineHeight: 1.2,
          whiteSpace: "normal",
        }}
        sx={{ display: "block", opacity: 1 }}
      />
    </ListItemButton>
  );
  return <>{button}</>;
}

export default function Sidebar({ mobileOpen = false, onClose = () => {} }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  return (
    <Drawer
      variant="permanent"
      open
      sx={{
        "& .MuiDrawer-paper": {
          width: isDesktop || mobileOpen ? expandedWidth : 52,
          overflowX: "hidden",
          border: 0,
          boxSizing: "border-box",
          bgcolor: "#07124e",
          transition: "width 180ms ease, background-color 180ms ease",
          zIndex: (t) => t.zIndex.drawer,
          "@media (max-width:899px)": {
            "&:hover, &:focus-within": {
              width: `${expandedWidth}px !important`,
              bgcolor: "#07124e",
            },
          },
        },
      }}
    >
      <Box
        className={`sidebar-rail flex h-full flex-col text-white ${isDesktop || mobileOpen ? "sidebar-expanded" : "sidebar-collapsed"}`}
      >
        <Toolbar className="sidebar-brand justify-start gap-2 px-3">
          <Box
            aria-label="CRM"
            className="grid size-7 shrink-0 place-items-center rounded-md bg-[#efbd72] text-[#07124e]"
          >
            <img src={logoIcon} className="w-20px h-22px text-white" />
          </Box>
          <Typography
            className="sidebar-brand-name"
            variant="h6"
            fontWeight={700}
            sx={{
              display: "block",
              opacity: 1,
              whiteSpace: "nowrap",
            }}
          >
            CRM
          </Typography>
        </Toolbar>
        <ul className="p-2 rounded-md gap-10">
          {navigationItems.map(({ label, path, icon: Icon }) => (
            <NavigationItem
              key={path}
              label={label}
              path={path}
              Icon={Icon}
              onNavigate={onClose}
            />
          ))}
        </ul>
        <Box className="sidebar-footer mt-auto border-t border-white/10 p-2">
          <>
            <Box className="flex min-h-11 items-center justify-start gap-2 rounded-md text-slate-200">
              <img src={logoutIcon} className="w-20px h-22px text-white p-2" />
              <h2 className="font-primary font-sm text-white text-regular">
                Logout
              </h2>
            </Box>
          </>
        </Box>
      </Box>
    </Drawer>
  );
}

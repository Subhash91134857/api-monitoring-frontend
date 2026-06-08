import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  Typography,
  Stack,
  IconButton,
  Tooltip,
  Collapse,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  MonitorHeart as MonitorIcon,
  Warning as IncidentIcon,
  Analytics as AnalyticsIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  ChevronLeft as ChevronLeftIcon,
  Menu as MenuIcon,
  ExpandLess,
  ExpandMore,
  Api as ApiIcon,
  History as HistoryIcon,
  Report as ReportIcon,
  Security as SecurityIcon,
} from "@mui/icons-material";
import { useAuth } from "../../../context/AuthContext";
import styles from "./Sidebar.module.css";

const drawerWidth = 280;
const miniDrawerWidth = 80;

const menuItems = [
  {
    path: "/",
    label: "Dashboard",
    icon: DashboardIcon,
    exact: true,
  },
  {
    path: "/monitoring",
    label: "Monitoring",
    icon: MonitorIcon,
    children: [
      { path: "/monitoring/apis", label: "API List", icon: ApiIcon },
      {
        path: "/monitoring/history",
        label: "Check History",
        icon: HistoryIcon,
      },
    ],
  },
  {
    path: "/incidents",
    label: "Incidents",
    icon: IncidentIcon,
    children: [
      {
        path: "/incidents/active",
        label: "Active Incidents",
        icon: IncidentIcon,
      },
      {
        path: "/incidents/history",
        label: "Incident History",
        icon: HistoryIcon,
      },
      { path: "/incidents/reports", label: "Reports", icon: ReportIcon },
    ],
  },
  {
    path: "/analytics",
    label: "Analytics",
    icon: AnalyticsIcon,
  },
  {
    path: "/notifications",
    label: "Notifications",
    icon: NotificationsIcon,
  },
  {
    path: "/settings",
    label: "Settings",
    icon: SettingsIcon,
    children: [
      { path: "/settings/profile", label: "Profile", icon: SecurityIcon },
      { path: "/settings/team", label: "Team", icon: SecurityIcon },
      { path: "/settings/billing", label: "Billing", icon: SecurityIcon },
    ],
  },
];

export const Sidebar = ({ open, onToggle, mobileOpen, onMobileToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [openMenus, setOpenMenus] = useState({});

  const handleMenuClick = (path, hasChildren) => {
    if (hasChildren) {
      setOpenMenus((prev) => ({ ...prev, [path]: !prev[path] }));
    } else {
      navigate(path);
    }
  };

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path) && path !== "/";
  };

  const sidebarContent = (
    <Box className={styles.sidebarContainer}>
      {/* Logo Section */}
      <Box className={styles.logoSection}>
        <Box className={styles.logoWrapper}>
          <Box className={styles.logoIcon}>
            <MonitorIcon sx={{ fontSize: 26 }} />
          </Box>

          {open && (
            <Typography variant="h6" className={styles.logoText}>
              API Guardian
            </Typography>
          )}
        </Box>

        <IconButton
          onClick={onToggle}
          className={styles.toggleBtn}
          sx={{
            display: { xs: "none", md: "flex" },
          }}
        >
          {open ? <ChevronLeftIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      <Divider className={styles.divider} />

      {/* Navigation Menu */}
      <List className={styles.navList}>
        {menuItems.map((item) => (
          <React.Fragment key={item.path}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => handleMenuClick(item.path, item.children)}
                selected={isActive(item.path, item.exact)}
                className={`${styles.navItem} ${isActive(item.path, item.exact) ? styles.activeNavItem : ""}`}
                sx={{
                  justifyContent: open ? "initial" : "center",
                  px: open ? 2.5 : 1.5,
                }}
              >
                <Tooltip title={!open ? item.label : ""} placement="right">
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 2 : "auto",
                      justifyContent: "center",
                      color: isActive(item.path, item.exact)
                        ? "#667eea"
                        : "inherit",
                    }}
                  >
                    <item.icon />
                  </ListItemIcon>
                </Tooltip>
                {open && (
                  <>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: "0.9rem",
                        fontWeight: isActive(item.path, item.exact) ? 600 : 500,
                      }}
                    />
                    {item.children &&
                      (openMenus[item.path] ? <ExpandLess /> : <ExpandMore />)}
                  </>
                )}
              </ListItemButton>
            </ListItem>

            {/* Submenu Items */}
            {item.children && open && (
              <Collapse in={openMenus[item.path]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.children.map((child) => (
                    <ListItemButton
                      key={child.path}
                      onClick={() => navigate(child.path)}
                      selected={location.pathname === child.path}
                      className={`${styles.subNavItem} ${location.pathname === child.path ? styles.activeSubNavItem : ""}`}
                      sx={{ pl: 4 }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <child.icon sx={{ fontSize: 20 }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={child.label}
                        primaryTypographyProps={{ fontSize: "0.85rem" }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider className={styles.divider} />

      {/* User Profile Section */}
      <Box className={styles.userSection}>
        <ListItem disablePadding>
          <ListItemButton
            className={styles.userButton}
            sx={{
              justifyContent: open ? "initial" : "center",
              px: open ? 2 : 1,
            }}
          >
            <Avatar
              className={styles.userAvatar}
              sx={{
                width: open ? 40 : 36,
                height: open ? 40 : 36,
                mr: open ? 2 : 0,
              }}
            >
              {user?.firstName?.charAt(0) || "U"}
            </Avatar>
            {open && (
              <Box>
                <Typography variant="body2" className={styles.userName}>
                  {user?.firstName} {user?.lastName}
                </Typography>
                <Typography variant="caption" className={styles.userRole}>
                  {user?.role || "User"}
                </Typography>
              </Box>
            )}
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton
            onClick={logout}
            className={styles.logoutButton}
            sx={{
              justifyContent: open ? "initial" : "center",
              px: open ? 2 : 1,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 2 : "auto",
                justifyContent: "center",
                color: "#f56565",
              }}
            >
              <LogoutIcon />
            </ListItemIcon>
            {open && (
              <ListItemText
                primary="Logout"
                primaryTypographyProps={{ color: "#f56565", fontWeight: 500 }}
              />
            )}
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        className={styles.desktopDrawer}
        classes={{ paper: styles.drawerPaper }}
        sx={{
          display: { xs: "none", md: "block" },
          width: open ? drawerWidth : miniDrawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : miniDrawerWidth,
            transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            overflowX: "hidden",
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileToggle}
        className={styles.mobileDrawer}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    </>
  );
};

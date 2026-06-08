// src/components/common/Layout/Header.jsx

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  InputBase,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Typography,
  Chip,
  alpha,
  Breadcrumbs,
  Link,
  Popover,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from "@mui/material";
import {
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Menu as MenuIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { useTheme } from "../../../context/ThemeContext";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.black, 0.05),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.black, 0.1),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

export const Header = ({ onMenuClick, sidebarOpen }) => {
  const { mode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [searchAnchor, setSearchAnchor] = useState(null);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/") return "Dashboard";
    if (path.startsWith("/monitoring")) return "Monitoring";
    if (path.startsWith("/incidents")) return "Incidents";
    if (path.startsWith("/analytics")) return "Analytics";
    if (path.startsWith("/notifications")) return "Notifications";
    if (path.startsWith("/settings")) return "Settings";
    return "API Guardian";
  };

  const getBreadcrumbs = () => {
    const paths = location.pathname.split("/").filter(Boolean);
    const breadcrumbs = [{ label: "Home", path: "/" }];

    let currentPath = "";
    paths.forEach((path) => {
      currentPath += `/${path}`;
      const label = path.charAt(0).toUpperCase() + path.slice(1);
      breadcrumbs.push({ label, path: currentPath });
    });

    return breadcrumbs;
  };

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);
  const handleNotificationOpen = (event) =>
    setNotificationAnchor(event.currentTarget);
  const handleNotificationClose = () => setNotificationAnchor(null);
  const handleSearchOpen = (event) => setSearchAnchor(event.currentTarget);
  const handleSearchClose = () => setSearchAnchor(null);

  const notifications = [
    {
      id: 1,
      message: "Payment Service is down",
      time: "2 min ago",
      severity: "error",
      read: false,
    },
    {
      id: 2,
      message: "API Response time increased",
      time: "5 min ago",
      severity: "warning",
      read: false,
    },
    {
      id: 3,
      message: "System health check passed",
      time: "10 min ago",
      severity: "success",
      read: true,
    },
    {
      id: 4,
      message: "New incident created",
      time: "15 min ago",
      severity: "info",
      read: true,
    },
  ];

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "success":
        return <CheckCircleIcon sx={{ fontSize: 20, color: "#48bb78" }} />;
      case "error":
        return <ErrorIcon sx={{ fontSize: 20, color: "#f56565" }} />;
      case "warning":
        return <WarningIcon sx={{ fontSize: 20, color: "#ed8936" }} />;
      default:
        return <InfoIcon sx={{ fontSize: 20, color: "#4299e1" }} />;
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AppBar
      position="fixed"
      sx={{
        width: {
          md: `calc(100% - ${sidebarOpen ? 280 : 80}px)`,
        },
        zIndex: (theme) => theme.zIndex.drawer - 1,
        backgroundColor: "background.paper",
        color: "text.primary",
        boxShadow: "0px 1px 0px rgba(0,0,0,0.08)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        {/* Left Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Mobile menu only */}
          <IconButton
            edge="start"
            color="inherit"
            onClick={onMenuClick}
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Center Section - Search */}

        <Box sx={{ flex: 1, maxWidth: 500 }}>
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search…"
              inputProps={{ "aria-label": "search" }}
              onClick={handleSearchOpen}
            />
          </Search>
        </Box>

        {/* Right Section */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={toggleTheme}>
            {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>

          <IconButton onClick={handleNotificationOpen}>
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <IconButton onClick={handleMenuOpen}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              }}
            >
              {user?.firstName?.charAt(0) || user?.username?.charAt(0) || "U"}
            </Avatar>
          </IconButton>
        </Box>
      </Toolbar>

      {/* Notifications Popover */}
      <Popover
        open={Boolean(notificationAnchor)}
        anchorEl={notificationAnchor}
        onClose={handleNotificationClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: { width: 360, maxHeight: 480, borderRadius: 2, mt: 1.5 },
        }}
      >
        <Box sx={{ p: 2, borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
          <Typography variant="subtitle1" fontWeight={600}>
            Notifications
          </Typography>
        </Box>
        <List sx={{ p: 0 }}>
          {notifications.map((notif) => (
            <React.Fragment key={notif.id}>
              <ListItem
                sx={{
                  bgcolor: !notif.read
                    ? "rgba(102,126,234,0.05)"
                    : "transparent",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.02)" },
                }}
              >
                <ListItemIcon>{getSeverityIcon(notif.severity)}</ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      variant="body2"
                      fontWeight={!notif.read ? 600 : 400}
                    >
                      {notif.message}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="caption" color="textSecondary">
                      {notif.time}
                    </Typography>
                  }
                />
              </ListItem>
              <Divider variant="inset" component="li" />
            </React.Fragment>
          ))}
        </List>
        <Box
          sx={{
            p: 1.5,
            textAlign: "center",
            borderTop: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <Link href="#" underline="hover" sx={{ cursor: "pointer" }}>
            View all notifications
          </Link>
        </Box>
      </Popover>

      {/* User Menu Popover */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: { width: 220, mt: 1.5, borderRadius: 2 },
        }}
      >
        <MenuItem
          onClick={() => {
            navigate("/settings/profile");
            handleMenuClose();
          }}
        >
          <PersonIcon sx={{ mr: 1.5, fontSize: 20 }} />
          My Profile
        </MenuItem>
        <MenuItem
          onClick={() => {
            navigate("/settings");
            handleMenuClose();
          }}
        >
          <SettingsIcon sx={{ mr: 1.5, fontSize: 20 }} />
          Settings
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <HelpIcon sx={{ mr: 1.5, fontSize: 20 }} />
          Help & Support
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => {
            // logout();
            handleMenuClose();
          }}
          sx={{ color: "#f56565" }}
        >
          <LogoutIcon sx={{ mr: 1.5, fontSize: 20 }} />
          Logout
        </MenuItem>
      </Menu>

      {/* Search Popover */}
      <Popover
        open={Boolean(searchAnchor)}
        anchorEl={searchAnchor}
        onClose={handleSearchClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        PaperProps={{
          sx: { width: 400, mt: 1, borderRadius: 2 },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Recent Searches
          </Typography>
          <List dense>
            <ListItem>
              <ListItemIcon>
                <SearchIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Payment Service" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <SearchIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Incident #INC-2024-001" />
            </ListItem>
          </List>
        </Box>
      </Popover>
    </AppBar>
  );
};

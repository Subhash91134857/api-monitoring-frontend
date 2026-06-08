import React, { useState } from "react";
import { Box, Toolbar } from "@mui/material";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import styles from "./Layout.module.css";

export const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box className={styles.layoutContainer}>
      <Sidebar
        open={sidebarOpen}
        mobileOpen={mobileOpen}
        onToggle={toggleSidebar}
        onMobileToggle={handleDrawerToggle}
      />
      
      <Box
        component="main"
        className={styles.mainContent}
        sx={{
          transition: "margin-left 0.3s ease",
        }}
      >
      <Header onMenuClick={handleDrawerToggle} sidebarOpen={sidebarOpen} />
        <Toolbar />
        <Box className={styles.contentWrapper}>{children}</Box>
      </Box>
    </Box>
  );
};

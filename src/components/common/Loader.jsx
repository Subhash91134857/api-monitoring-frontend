import React from "react";
import { CircularProgress, Box, Typography } from "@mui/material";
import styles from "./Loader.module.css";

export const Loader = ({ message = "Loading...", fullScreen = false }) => {
  if (fullScreen) {
    return (
      <Box className={styles.fullScreenLoader}>
        <div className={styles.loaderContainer}>
          <div className={styles.spinner}></div>
          <Typography variant="body2" className={styles.loaderText}>
            {message}
          </Typography>
        </div>
      </Box>
    );
  }

  return (
    <Box className={styles.loaderWrapper}>
      <CircularProgress className={styles.circularLoader} />
      <Typography variant="caption" className={styles.loaderText}>
        {message}
      </Typography>
    </Box>
  );
};

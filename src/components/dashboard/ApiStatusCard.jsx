// src/components/dashboard/ApiStatusCard.jsx

import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  LinearProgress,
  Stack,
} from "@mui/material";
import { CheckCircle, Error, Warning, Speed } from "@mui/icons-material";
import styles from "./ApiStatusCard.module.css";

export const ApiStatusCard = ({ api, onClick }) => {
  const getStatusConfig = () => {
    switch (api.currentStatus) {
      case "UP":
        return { color: "#48bb78", icon: CheckCircle, label: "UP" };
      case "DOWN":
        return { color: "#f56565", icon: Error, label: "DOWN" };
      case "DEGRADED":
        return { color: "#ed8936", icon: Warning, label: "DEGRADED" };
      default:
        return { color: "#a0aec0", icon: Speed, label: "UNKNOWN" };
    }
  };

  const config = getStatusConfig();
  const StatusIcon = config.icon;

  return (
    <Card className={styles.apiCard} onClick={() => onClick(api)}>
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography variant="h6" className={styles.apiName}>
            {api.name}
          </Typography>
          <Chip
            size="small"
            icon={<StatusIcon sx={{ fontSize: 16 }} />}
            label={config.label}
            className={styles.statusChip}
            sx={{
              bgcolor: `${config.color}20`,
              color: config.color,
              "& .MuiChip-icon": { color: config.color },
            }}
          />
        </Box>

        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Box>
            <Typography variant="caption" className={styles.metricLabel}>
              Response Time
            </Typography>
            <Typography variant="body2" className={styles.metricValue}>
              {api.lastResponseTimeMs || 0}ms
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" className={styles.metricLabel}>
              Uptime
            </Typography>
            <Typography variant="body2" className={styles.metricValue}>
              {api.uptimePercentage?.toFixed(2) || 100}%
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" className={styles.metricLabel}>
              Checks
            </Typography>
            <Typography variant="body2" className={styles.metricValue}>
              {api.totalChecks || 0}
            </Typography>
          </Box>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={api.uptimePercentage || 100}
          className={styles.uptimeProgress}
          sx={{
            bgcolor: `${config.color}20`,
            "& .MuiLinearProgress-bar": { bgcolor: config.color },
          }}
        />
      </CardContent>
    </Card>
  );
};

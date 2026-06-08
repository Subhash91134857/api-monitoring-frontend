import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  LinearProgress,
} from "@mui/material";
import { TrendingUp, TrendingDown } from "@mui/icons-material";
import styles from "./StatsCards.module.css";

export const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: "Total APIs",
      value: stats.totalApis || 0,
      icon: "📊",
      color: "#667eea",
      trend: "up",
      trendValue: "+12%",
    },
    {
      title: "Active APIs",
      value: stats.activeApis || 0,
      icon: "✅",
      color: "#48bb78",
    },
    {
      title: "Avg Response Time",
      value: `${stats.avgResponseTime || 0}ms`,
      icon: "⚡",
      color: "#4299e1",
      trend: "down",
      trendValue: "-8%",
    },
    {
      title: "Overall Uptime",
      value: `${stats.overallUptime?.toFixed(2) || 100}%`,
      icon: "📈",
      color: "#ed8936",
      trend: "up",
      trendValue: "+2%",
    },
  ];

  return (
    <div className={styles.statsGrid}>
      {cards.map((card, index) => (
        <Card key={index} className={styles.statCard}>
          <CardContent>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Box>
                <Typography variant="caption" className={styles.statLabel}>
                  {card.title}
                </Typography>
                <Typography variant="h3" className={styles.statValue}>
                  {card.value}
                </Typography>
                {card.trend && (
                  <Box display="flex" alignItems="center" mt={1}>
                    {card.trend === "up" ? (
                      <TrendingUp
                        className={styles.trendUp}
                        sx={{ fontSize: 14 }}
                      />
                    ) : (
                      <TrendingDown
                        className={styles.trendDown}
                        sx={{ fontSize: 14 }}
                      />
                    )}
                    <Typography
                      variant="caption"
                      className={
                        card.trend === "up" ? styles.trendUp : styles.trendDown
                      }
                    >
                      {card.trendValue}
                    </Typography>
                  </Box>
                )}
              </Box>
              <div
                className={styles.statIconWrapper}
                style={{ backgroundColor: `${card.color}20` }}
              >
                <span className={styles.statIconEmoji}>{card.icon}</span>
              </div>
            </Box>
          </CardContent>
          <LinearProgress
            variant="determinate"
            value={75}
            className={styles.statProgress}
            sx={{ "& .MuiLinearProgress-bar": { bgcolor: card.color } }}
          />
        </Card>
      ))}
    </div>
  );
};

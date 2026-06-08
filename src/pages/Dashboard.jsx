import React, { useState, useEffect } from "react";
import "chart.js/auto";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Grid,
} from "@mui/material";
import { Refresh } from "@mui/icons-material";
import { StatsCards } from "../components/dashboard/StatsCards";
import { ApiStatusCard } from "../components/dashboard/ApiStatusCard";
import { monitoringService } from "../services/monitoring.service";
import { incidentService } from "../services/incident.service";
import { Loader } from "../components/common/Loader";
import toast from "react-hot-toast";
import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [apis, setApis] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [responseTimeData, setResponseTimeData] = useState({
    labels: [],
    datasets: [],
  });

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, apisRes, incidentsRes] = await Promise.all([
        monitoringService.getStats(),
        monitoringService.getAllApis({ page: 0, size: 6 }),
        incidentService.getActiveIncidents(),
      ]);

      setStats(statsRes.data);
      setApis(apisRes.data.content || []);
      setIncidents(incidentsRes.data || []);
      prepareChartData(apisRes.data.content || []);
    } catch (error) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const prepareChartData = (apiList) => {
    const labels = apiList.map((api) => api.name);
    const responseTimes = apiList.map((api) => api.lastResponseTimeMs || 0);
    setResponseTimeData({
      labels,
      datasets: [
        {
          label: "Response Time (ms)",
          data: responseTimes,
          fill: true,
          backgroundColor: "rgba(102, 126, 234, 0.1)",
          borderColor: "#667eea",
          borderWidth: 3,
          tension: 0.4,
          pointBackgroundColor: "#667eea",
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 4,
        },
      ],
    });
  };

  const uptimeData = {
    labels: ["Operational", "Degraded", "Down"],
    datasets: [
      {
        data: [stats.upApis || 0, stats.degradedApis || 0, stats.downApis || 0],
        backgroundColor: ["#48bb78", "#ed8936", "#f56565"],
        borderWidth: 0,
        hoverOffset: 10,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 20,
        },
      },
    },
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
    scales: { y: { beginAtZero: true, grid: { color: "rgba(0,0,0,0.05)" } } },
  };

  if (loading) return <Loader message="Loading dashboard..." />;

  return (
    <Box className={styles.dashboardContainer}>
      <Box className={styles.headerSection}>
        <Typography variant="h4" className={styles.pageTitle}>
          Dashboard
        </Typography>
        <Typography variant="body2" className={styles.pageSubtitle}>
          Welcome back! Here's what's happening with your services today.
        </Typography>
      </Box>

      <StatsCards stats={stats} />
      <Grid container spacing={3} className={styles.chartsSection}>
        {/* Response Time Trends */}
        <Grid item xs={12} md={6}>
          <Card className={styles.chartCard}>
            <CardContent className={styles.chartContent}>
              <Box className={styles.chartHeader}>
                <Typography variant="h6" className={styles.chartTitle}>
                  Response Time Trends
                </Typography>

                <IconButton
                  size="small"
                  onClick={fetchDashboardData}
                  className={styles.refreshButton}
                >
                  <Refresh />
                </IconButton>
              </Box>

              <Box className={styles.chartWrapper}>
                <Line data={responseTimeData} options={lineChartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Service Health Distribution */}
        <Grid item xs={12} md={6}>
          <Card className={styles.chartCard}>
            <CardContent className={styles.chartContent}>
              <Box className={styles.chartHeader}>
                <Typography variant="h6" className={styles.chartTitle}>
                  Service Health Distribution
                </Typography>
              </Box>

              <Box className={styles.doughnutWrapper}>
                <Doughnut data={uptimeData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" className={styles.sectionTitle} mt={4} mb={2}>
        API Status Overview
      </Typography>
      <Grid container spacing={3}>
        {apis.map((api) => (
          <Grid item xs={12} md={6} lg={4} key={api.id}>
            <ApiStatusCard
              api={api}
              onClick={() => console.log("Navigate to API details")}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;

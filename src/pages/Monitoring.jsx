import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  Chip,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  LinearProgress,
  Tabs,
  Tab,
  Tooltip,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  History as HistoryIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";
import { monitoringService } from "../services/monitoring.service";
import toast from "react-hot-toast";
import styles from "./Monitoring.module.css";

const Monitoring = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedApi, setSelectedApi] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    healthEndpoint: "/health",
    method: "GET",
    checkInterval: 60,
    timeout: 5000,
    retryCount: 2,
    category: "",
    priority: 1,
    expectedStatusCode: 200,
    expectedResponseBody: "",
  });

  useEffect(() => {
    fetchApis();
  }, []);

  const fetchApis = async () => {
    setLoading(true);
    try {
      const response = await monitoringService.getAllApis({
        page: 0,
        size: 100,
      });
      setApis(response.data.content || []);
    } catch (error) {
      toast.error("Failed to fetch APIs");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (selectedApi) {
        await monitoringService.updateApi(selectedApi.id, formData);
        toast.success("API updated successfully");
      } else {
        await monitoringService.createApi(formData);
        toast.success("API created successfully");
      }
      fetchApis();
      handleCloseDialog();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await monitoringService.toggleApiStatus(id, !currentStatus);
      toast.success(
        `API ${!currentStatus ? "activated" : "deactivated"} successfully`,
      );
      fetchApis();
    } catch (error) {
      toast.error("Failed to toggle status");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this API?")) {
      try {
        await monitoringService.deleteApi(id);
        toast.success("API deleted successfully");
        fetchApis();
      } catch (error) {
        toast.error("Failed to delete API");
      }
    }
  };

  const handleOpenDialog = (api = null) => {
    if (api) {
      setSelectedApi(api);
      setFormData({
        name: api.name,
        url: api.url,
        healthEndpoint: api.healthEndpoint || "/health",
        method: api.method || "GET",
        checkInterval: api.checkInterval || 60,
        timeout: api.timeout || 5000,
        retryCount: api.retryCount || 2,
        category: api.category || "",
        priority: api.priority || 1,
        expectedStatusCode: api.expectedStatusCode || 200,
        expectedResponseBody: api.expectedResponseBody || "",
      });
    } else {
      setSelectedApi(null);
      setFormData({
        name: "",
        url: "",
        healthEndpoint: "/health",
        method: "GET",
        checkInterval: 60,
        timeout: 5000,
        retryCount: 2,
        category: "",
        priority: 1,
        expectedStatusCode: 200,
        expectedResponseBody: "",
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedApi(null);
  };

  const getStatusChip = (status) => {
    const config = {
      UP: { color: "success", icon: <CheckCircleIcon /> },
      DOWN: { color: "error", icon: <ErrorIcon /> },
      DEGRADED: { color: "warning", icon: <WarningIcon /> },
      UNKNOWN: { color: "default", icon: null },
    };
    const { color, icon } = config[status] || config.UNKNOWN;
    return <Chip icon={icon} label={status} color={color} size="small" />;
  };

  const filteredApis = apis.filter((api) => {
    if (activeTab === 0) return true;
    if (activeTab === 1) return api.currentStatus === "UP";
    if (activeTab === 2) return api.currentStatus === "DOWN";
    if (activeTab === 3) return api.currentStatus === "DEGRADED";
    return true;
  });

  if (loading) {
    return <LinearProgress className={styles.loader} />;
  }

  return (
    <Box className={styles.container}>
      <Box className={styles.header}>
        <Box>
          <Typography variant="h4" className={styles.title}>
            API Monitoring
          </Typography>
          <Typography variant="body2" className={styles.subtitle}>
            Configure and manage your monitored APIs
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
          className={styles.addButton}
        >
          Add New API
        </Button>
      </Box>

      <Card className={styles.statsCard}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={6} sm={3}>
              <Box className={styles.statBox}>
                <Typography variant="caption" className={styles.statLabel}>
                  Total APIs
                </Typography>
                <Typography variant="h4" className={styles.statValue}>
                  {apis.length}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box className={styles.statBox}>
                <Typography variant="caption" className={styles.statLabel}>
                  Healthy
                </Typography>
                <Typography
                  variant="h4"
                  className={styles.statValue}
                  style={{ color: "#48bb78" }}
                >
                  {apis.filter((a) => a.currentStatus === "UP").length}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box className={styles.statBox}>
                <Typography variant="caption" className={styles.statLabel}>
                  Down
                </Typography>
                <Typography
                  variant="h4"
                  className={styles.statValue}
                  style={{ color: "#f56565" }}
                >
                  {apis.filter((a) => a.currentStatus === "DOWN").length}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Box className={styles.statBox}>
                <Typography variant="caption" className={styles.statLabel}>
                  Degraded
                </Typography>
                <Typography
                  variant="h4"
                  className={styles.statValue}
                  style={{ color: "#ed8936" }}
                >
                  {apis.filter((a) => a.currentStatus === "DEGRADED").length}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card className={styles.tableCard}>
        <CardContent>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            className={styles.tabs}
          >
            <Tab label="All" />
            <Tab label="Healthy" />
            <Tab label="Down" />
            <Tab label="Degraded" />
          </Tabs>

          <TableContainer className={styles.tableContainer}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>URL</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Response Time</TableCell>
                  <TableCell>Uptime</TableCell>
                  <TableCell>Interval</TableCell>
                  <TableCell>Active</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredApis.map((api) => (
                  <TableRow key={api.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {api.name}
                      </Typography>
                      <Typography variant="caption" className={styles.category}>
                        {api.category}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" className={styles.url}>
                        {api.url}
                      </Typography>
                    </TableCell>
                    <TableCell>{getStatusChip(api.currentStatus)}</TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>
                        {api.lastResponseTimeMs || 0}ms
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>
                        {api.uptimePercentage?.toFixed(2) || 100}%
                      </Typography>
                    </TableCell>
                    <TableCell>{api.checkInterval}s</TableCell>
                    <TableCell>
                      <Switch
                        checked={api.isActive}
                        onChange={() =>
                          handleToggleStatus(api.id, api.isActive)
                        }
                        color="success"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Edit">
                        <IconButton
                          size="small"
                          onClick={() => handleOpenDialog(api)}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(api.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="History">
                        <IconButton size="small">
                          <HistoryIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle className={styles.dialogTitle}>
          {selectedApi ? "Edit API Configuration" : "Add New API to Monitor"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} className={styles.dialogContent}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="API Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="URL"
                value={formData.url}
                onChange={(e) =>
                  setFormData({ ...formData, url: e.target.value })
                }
                placeholder="https://api.example.com"
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Health Endpoint"
                value={formData.healthEndpoint}
                onChange={(e) =>
                  setFormData({ ...formData, healthEndpoint: e.target.value })
                }
                placeholder="/health"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>HTTP Method</InputLabel>
                <Select
                  value={formData.method}
                  label="HTTP Method"
                  onChange={(e) =>
                    setFormData({ ...formData, method: e.target.value })
                  }
                >
                  <MenuItem value="GET">GET</MenuItem>
                  <MenuItem value="POST">POST</MenuItem>
                  <MenuItem value="PUT">PUT</MenuItem>
                  <MenuItem value="DELETE">DELETE</MenuItem>
                  <MenuItem value="HEAD">HEAD</MenuItem>
                  <MenuItem value="OPTIONS">OPTIONS</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Check Interval (seconds)"
                value={formData.checkInterval}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    checkInterval: parseInt(e.target.value),
                  })
                }
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Timeout (ms)"
                value={formData.timeout}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    timeout: parseInt(e.target.value),
                  })
                }
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Retry Count"
                value={formData.retryCount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    retryCount: parseInt(e.target.value),
                  })
                }
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                placeholder="Payment, Auth, Inventory"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={formData.priority}
                  label="Priority"
                  onChange={(e) =>
                    setFormData({ ...formData, priority: e.target.value })
                  }
                >
                  <MenuItem value={1}>Low (1) - Informational</MenuItem>
                  <MenuItem value={2}>Medium (2) - Warning</MenuItem>
                  <MenuItem value={3}>High (3) - Important</MenuItem>
                  <MenuItem value={4}>
                    Critical (4) - Business Critical
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Expected Status Code"
                value={formData.expectedStatusCode}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    expectedStatusCode: parseInt(e.target.value),
                  })
                }
                placeholder="200"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Expected Response Body"
                value={formData.expectedResponseBody}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    expectedResponseBody: e.target.value,
                  })
                }
                placeholder='{"status":"ok"}'
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className={styles.dialogActions}>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            className={styles.saveButton}
          >
            {selectedApi ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Monitoring;

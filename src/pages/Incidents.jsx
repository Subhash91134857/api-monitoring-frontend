import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Stack,
  Tabs,
  Tab,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  LinearProgress,
  Tooltip,
  Badge,
} from '@mui/material';
import {
  Error as ErrorIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Assignment as AssignmentIcon,
  AccessTime as AccessTimeIcon,
  Person as PersonIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Close as CloseIcon,
  Refresh as RefreshIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import { incidentService } from '../services/incident.service';
import { formatDistanceToNow, format } from 'date-fns';
import toast from 'react-hot-toast';
import styles from './Incidents.module.css';

const severityConfig = {
  CRITICAL: { color: 'error', icon: ErrorIcon, label: 'Critical', bg: '#fee7e7' },
  HIGH: { color: 'warning', icon: WarningIcon, label: 'High', bg: '#fff3e0' },
  MEDIUM: { color: 'info', icon: InfoIcon, label: 'Medium', bg: '#e3f2fd' },
  LOW: { color: 'success', icon: CheckCircleIcon, label: 'Low', bg: '#e6f7e6' },
};

const statusColors = {
  OPEN: { color: 'error', label: 'Open', bg: '#fee7e7' },
  ACKNOWLEDGED: { color: 'warning', label: 'Acknowledged', bg: '#fff3e0' },
  INVESTIGATING: { color: 'info', label: 'Investigating', bg: '#e3f2fd' },
  RESOLVED: { color: 'success', label: 'Resolved', bg: '#e6f7e6' },
  CLOSED: { color: 'default', label: 'Closed', bg: '#f0f0f0' },
};

const Incidents = () => {
  const [incidents, setIncidents] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [openDetailDialog, setOpenDetailDialog] = useState(false);
  const [openResolveDialog, setOpenResolveDialog] = useState(false);
  const [resolution, setResolution] = useState('');
  const [timeline, setTimeline] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchIncidents, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    await Promise.all([fetchIncidents(), fetchStats()]);
  };

  const fetchIncidents = async () => {
    try {
      const response = await incidentService.getAllIncidents({ page: 0, size: 100 });
      setIncidents(response.data.content || []);
    } catch (error) {
      console.error('Failed to fetch incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await incidentService.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const handleAcknowledge = async (id) => {
    try {
      await incidentService.acknowledgeIncident(id);
      toast.success('Incident acknowledged');
      fetchIncidents();
    } catch (error) {
      toast.error('Failed to acknowledge incident');
    }
  };

  const handleStartInvestigating = async (id) => {
    try {
      await incidentService.startInvestigating(id);
      toast.success('Investigation started');
      fetchIncidents();
    } catch (error) {
      toast.error('Failed to start investigation');
    }
  };

  const handleResolve = async () => {
    if (!resolution.trim()) {
      toast.error('Please provide resolution notes');
      return;
    }
    try {
      await incidentService.resolveIncident(selectedIncident.id, resolution);
      toast.success('Incident resolved');
      setOpenResolveDialog(false);
      setResolution('');
      fetchIncidents();
    } catch (error) {
      toast.error('Failed to resolve incident');
    }
  };

  const handleViewDetails = async (incident) => {
    setSelectedIncident(incident);
    setOpenDetailDialog(true);
    try {
      const response = await incidentService.getTimeline(incident.id);
      setTimeline(response.data || []);
    } catch (error) {
      console.error('Failed to fetch timeline:', error);
    }
  };

  const getSeverityIcon = (severity) => {
    const SeverityIcon = severityConfig[severity]?.icon || ErrorIcon;
    return <SeverityIcon />;
  };

  const filteredIncidents = incidents.filter(incident => {
    if (activeTab === 0) return true;
    if (activeTab === 1) return incident.status === 'OPEN';
    if (activeTab === 2) return incident.status === 'ACKNOWLEDGED';
    if (activeTab === 3) return incident.status === 'INVESTIGATING';
    if (activeTab === 4) return incident.status === 'RESOLVED';
    if (activeTab === 5) return incident.status === 'CLOSED';
    return true;
  });

  const getActionButtons = (incident) => {
    switch (incident.status) {
      case 'OPEN':
        return (
          <Button
            size="small"
            variant="contained"
            onClick={() => handleAcknowledge(incident.id)}
            className={styles.actionButton}
          >
            Acknowledge
          </Button>
        );
      case 'ACKNOWLEDGED':
        return (
          <Button
            size="small"
            variant="contained"
            onClick={() => handleStartInvestigating(incident.id)}
            className={styles.actionButton}
          >
            Investigate
          </Button>
        );
      case 'INVESTIGATING':
        return (
          <Button
            size="small"
            variant="contained"
            onClick={() => {
              setSelectedIncident(incident);
              setOpenResolveDialog(true);
            }}
            className={styles.actionButton}
          >
            Resolve
          </Button>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return <LinearProgress className={styles.loader} />;
  }

  return (
    <Box className={styles.container}>
      <Box className={styles.header}>
        <Box>
          <Typography variant="h4" className={styles.title}>
            Incident Management
          </Typography>
          <Typography variant="body2" className={styles.subtitle}>
            Track and manage service incidents from detection to resolution
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchData}
          className={styles.refreshButton}
        >
          Refresh
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} className={styles.statsGrid}>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card className={styles.statCard}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h3" className={styles.statNumber} style={{ color: '#f56565' }}>
                    {stats.openIncidents || 0}
                  </Typography>
                  <Typography variant="caption" className={styles.statLabel}>Open</Typography>
                </Box>
                <Avatar className={styles.statIcon} style={{ backgroundColor: '#fee7e7', color: '#f56565' }}>
                  <ErrorIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card className={styles.statCard}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h3" className={styles.statNumber} style={{ color: '#ed8936' }}>
                    {stats.acknowledgedIncidents || 0}
                  </Typography>
                  <Typography variant="caption" className={styles.statLabel}>Acknowledged</Typography>
                </Box>
                <Avatar className={styles.statIcon} style={{ backgroundColor: '#fff3e0', color: '#ed8936' }}>
                  <AssignmentIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card className={styles.statCard}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h3" className={styles.statNumber} style={{ color: '#4299e1' }}>
                    {stats.investigatingIncidents || 0}
                  </Typography>
                  <Typography variant="caption" className={styles.statLabel}>Investigating</Typography>
                </Box>
                <Avatar className={styles.statIcon} style={{ backgroundColor: '#e3f2fd', color: '#4299e1' }}>
                  <AccessTimeIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card className={styles.statCard}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h3" className={styles.statNumber} style={{ color: '#48bb78' }}>
                    {stats.resolvedIncidents || 0}
                  </Typography>
                  <Typography variant="caption" className={styles.statLabel}>Resolved (30d)</Typography>
                </Box>
                <Avatar className={styles.statIcon} style={{ backgroundColor: '#e6f7e6', color: '#48bb78' }}>
                  <CheckCircleIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card className={styles.statCard}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h3" className={styles.statNumber} style={{ color: '#667eea' }}>
                    {stats.mttrMeanTimeToResolve?.toFixed(0) || 0}m
                  </Typography>
                  <Typography variant="caption" className={styles.statLabel}>MTTR (avg)</Typography>
                </Box>
                <Avatar className={styles.statIcon} style={{ backgroundColor: '#e8eaff', color: '#667eea' }}>
                  <TimelineIcon />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Incidents Table */}
      <Card className={styles.tableCard}>
        <CardContent>
          <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} className={styles.tabs}>
            <Tab label="All" />
            <Tab label="Open" />
            <Tab label="Acknowledged" />
            <Tab label="Investigating" />
            <Tab label="Resolved" />
            <Tab label="Closed" />
          </Tabs>

          <TableContainer className={styles.tableContainer}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Incident</TableCell>
                  <TableCell>API</TableCell>
                  <TableCell>Severity</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Started</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredIncidents.map((incident) => (
                  <TableRow key={incident.id} hover>
                    <TableCell>
                      <Stack spacing={0.5}>
                        <Typography variant="body2" fontWeight={600}>
                          {incident.incidentNumber}
                        </Typography>
                        <Typography variant="caption" className={styles.incidentTitle}>
                          {incident.title}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>{incident.apiName}</TableCell>
                    <TableCell>
                      <Chip
                        icon={getSeverityIcon(incident.severity)}
                        label={severityConfig[incident.severity]?.label}
                        size="small"
                        color={severityConfig[incident.severity]?.color}
                        className={styles.severityChip}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={statusColors[incident.status]?.label}
                        size="small"
                        className={styles.statusChip}
                        style={{
                          backgroundColor: statusColors[incident.status]?.bg,
                          color: statusColors[incident.status]?.color === 'error' ? '#f56565' : 
                                 statusColors[incident.status]?.color === 'warning' ? '#ed8936' :
                                 statusColors[incident.status]?.color === 'info' ? '#4299e1' :
                                 statusColors[incident.status]?.color === 'success' ? '#48bb78' : '#718096',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Tooltip title={format(new Date(incident.startedAt), 'PPpp')}>
                        <span>{formatDistanceToNow(new Date(incident.startedAt), { addSuffix: true })}</span>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      {incident.durationSeconds 
                        ? `${Math.floor(incident.durationSeconds / 60)}m ${incident.durationSeconds % 60}s`
                        : '-'}
                    </TableCell>
                    <TableCell>
                      {incident.assignedToName ? (
                        <Chip
                          icon={<PersonIcon />}
                          label={incident.assignedToName}
                          size="small"
                          variant="outlined"
                        />
                      ) : (
                        '-'
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <Tooltip title="View Details">
                          <IconButton size="small" onClick={() => handleViewDetails(incident)}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        {getActionButtons(incident)}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Incident Detail Dialog */}
      <Dialog open={openDetailDialog} onClose={() => setOpenDetailDialog(false)} maxWidth="md" fullWidth>
        {selectedIncident && (
          <>
            <DialogTitle className={styles.dialogTitle}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight={700}>
                  {selectedIncident.incidentNumber}
                </Typography>
                <IconButton onClick={() => setOpenDetailDialog(false)} size="small">
                  <CloseIcon />
                </IconButton>
              </Box>
            </DialogTitle>
            <DialogContent className={styles.dialogContent}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="h5" className={styles.incidentDetailTitle}>
                    {selectedIncident.title}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box className={styles.detailItem}>
                    <Typography variant="caption" className={styles.detailLabel}>API</Typography>
                    <Typography variant="body2" fontWeight={500}>{selectedIncident.apiName}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box className={styles.detailItem}>
                    <Typography variant="caption" className={styles.detailLabel}>Severity</Typography>
                    <Chip
                      icon={getSeverityIcon(selectedIncident.severity)}
                      label={severityConfig[selectedIncident.severity]?.label}
                      size="small"
                      color={severityConfig[selectedIncident.severity]?.color}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box className={styles.detailItem}>
                    <Typography variant="caption" className={styles.detailLabel}>Status</Typography>
                    <Chip
                      label={statusColors[selectedIncident.status]?.label}
                      size="small"
                      style={{
                        backgroundColor: statusColors[selectedIncident.status]?.bg,
                        color: statusColors[selectedIncident.status]?.color === 'error' ? '#f56565' : 
                               statusColors[selectedIncident.status]?.color === 'warning' ? '#ed8936' :
                               statusColors[selectedIncident.status]?.color === 'info' ? '#4299e1' :
                               statusColors[selectedIncident.status]?.color === 'success' ? '#48bb78' : '#718096',
                      }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box className={styles.detailItem}>
                    <Typography variant="caption" className={styles.detailLabel}>Started At</Typography>
                    <Typography variant="body2">{format(new Date(selectedIncident.startedAt), 'PPpp')}</Typography>
                  </Box>
                </Grid>
                {selectedIncident.resolvedAt && (
                  <Grid item xs={12} md={6}>
                    <Box className={styles.detailItem}>
                      <Typography variant="caption" className={styles.detailLabel}>Resolved At</Typography>
                      <Typography variant="body2">{format(new Date(selectedIncident.resolvedAt), 'PPpp')}</Typography>
                    </Box>
                  </Grid>
                )}
                <Grid item xs={12}>
                  <Box className={styles.detailItem}>
                    <Typography variant="caption" className={styles.detailLabel}>Description</Typography>
                    <Typography variant="body2">{selectedIncident.description || 'No description provided'}</Typography>
                  </Box>
                </Grid>
                {selectedIncident.rootCause && (
                  <Grid item xs={12}>
                    <Box className={styles.detailItem}>
                      <Typography variant="caption" className={styles.detailLabel}>Root Cause</Typography>
                      <Typography variant="body2">{selectedIncident.rootCause}</Typography>
                    </Box>
                  </Grid>
                )}
                {selectedIncident.resolutionNotes && (
                  <Grid item xs={12}>
                    <Box className={styles.detailItem}>
                      <Typography variant="caption" className={styles.detailLabel}>Resolution Notes</Typography>
                      <Typography variant="body2">{selectedIncident.resolutionNotes}</Typography>
                    </Box>
                  </Grid>
                )}
                
                {/* Timeline */}
                {timeline.length > 0 && (
                  <Grid item xs={12}>
                    <Typography variant="subtitle1" fontWeight={600} className={styles.timelineTitle}>
                      Timeline
                    </Typography>
                    <Box className={styles.timeline}>
                      {timeline.map((entry, index) => (
                        <Box key={entry.id} className={styles.timelineItem}>
                          <Box className={styles.timelineDot} />
                          {index < timeline.length - 1 && <Box className={styles.timelineLine} />}
                          <Box className={styles.timelineContent}>
                            <Typography variant="caption" className={styles.timelineTime}>
                              {format(new Date(entry.performedAt), 'PPpp')}
                            </Typography>
                            <Typography variant="body2">{entry.description}</Typography>
                            {entry.performedBy && (
                              <Typography variant="caption" className={styles.timelineUser}>
                                by {entry.performedBy}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions className={styles.dialogActions}>
              <Button onClick={() => setOpenDetailDialog(false)}>Close</Button>
              {selectedIncident.status !== 'RESOLVED' && selectedIncident.status !== 'CLOSED' && (
                <Button
                  variant="contained"
                  onClick={() => {
                    setOpenDetailDialog(false);
                    if (selectedIncident.status === 'OPEN') {
                      handleAcknowledge(selectedIncident.id);
                    } else if (selectedIncident.status === 'ACKNOWLEDGED') {
                      handleStartInvestigating(selectedIncident.id);
                    } else if (selectedIncident.status === 'INVESTIGATING') {
                      setOpenResolveDialog(true);
                    }
                  }}
                  className={styles.actionButton}
                >
                  {selectedIncident.status === 'OPEN' ? 'Acknowledge' :
                   selectedIncident.status === 'ACKNOWLEDGED' ? 'Start Investigating' :
                   selectedIncident.status === 'INVESTIGATING' ? 'Resolve' : 'Close'}
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Resolve Dialog */}
      <Dialog open={openResolveDialog} onClose={() => setOpenResolveDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Resolve Incident</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Resolution Notes"
            placeholder="Describe how the incident was resolved..."
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
            className={styles.resolveTextArea}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenResolveDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleResolve} className={styles.actionButton}>
            Resolve Incident
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Incidents;
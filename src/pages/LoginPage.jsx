import React from 'react';
import { Box } from '@mui/material';
import { Login } from '../components/auth/Login';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  return (
    <Box className={styles.loginContainer}>
      <Box className={styles.backgroundGradient} />
      
      <Box className={styles.loginWrapper}>
        {/* Brand Section - Left Side */}
        <Box className={styles.brandSection}>
          <Box className={styles.brandContent}>
            <Box className={styles.logoWrapper}>
              <Box className={styles.logoIcon}>🛡️</Box>
              <Box component="span" className={styles.brandName}>API Guardian</Box>
            </Box>
            <Box component="h2" className={styles.tagline}>Monitor Your APIs with Confidence</Box>
            <Box component="p" className={styles.description}>
              Real-time monitoring, instant alerts, and comprehensive incident management for your critical services.
            </Box>
            <Box className={styles.featuresList}>
              {[
                'Real-time API health checks',
                'Multi-channel alerts (Email, Slack, SMS)',
                'Automated incident management',
                '99.99% uptime SLA',
              ].map((feature, i) => (
                <Box key={i} className={styles.featureItem}>
                  <span className={styles.featureIcon}>✓</span>
                  <Box component="span">{feature}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Form Section - Right Side */}
        <Box className={styles.formSection}>
          <Login />
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;
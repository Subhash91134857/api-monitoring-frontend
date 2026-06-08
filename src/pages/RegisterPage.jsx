// src/pages/RegisterPage.jsx

import React from 'react';
import { Box } from '@mui/material';
import { Register } from '../components/auth/Register';
import styles from './RegisterPage.module.css';

const RegisterPage = () => {
  return (
    <Box className={styles.registerContainer}>
      <Box className={styles.backgroundGradient} />
      
      <Box className={styles.registerWrapper}>
        {/* Brand Section - Left Side */}
        <Box className={styles.brandSection}>
          <Box className={styles.brandContent}>
            <Box className={styles.logoWrapper}>
              <Box className={styles.logoIcon}>🛡️</Box>
              <Box component="span" className={styles.brandName}>API Guardian</Box>
            </Box>
            <Box component="h2" className={styles.tagline}>Join the Future of API Monitoring</Box>
            <Box className={styles.stats}>
              <Box className={styles.statItem}>
                <Box component="h3" className={styles.statNumber}>500+</Box>
                <Box component="span">Companies Trust Us</Box>
              </Box>
              <Box className={styles.statItem}>
                <Box component="h3" className={styles.statNumber}>99.99%</Box>
                <Box component="span">Uptime SLA</Box>
              </Box>
              <Box className={styles.statItem}>
                <Box component="h3" className={styles.statNumber}>24/7</Box>
                <Box component="span">Support</Box>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Form Section - Right Side */}
        <Box className={styles.formSection}>
          <Register />
        </Box>
      </Box>
    </Box>
  );
};

export default RegisterPage;
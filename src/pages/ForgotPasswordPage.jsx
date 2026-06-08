

import React from 'react';
import { Box } from '@mui/material';
import { ForgotPassword } from '../components/auth/ForgotPassword';
import styles from './ForgotPassword.module.css';

const ForgotPasswordPage = () => {
  return (
    <Box className={styles.container}>
      <Box className={styles.backgroundGradient} />
      
      <Box className={styles.wrapper}>
        {/* Brand Section */}
        <Box className={styles.brandSection}>
          <Box className={styles.brandContent}>
            <Box className={styles.logoWrapper}>
              <Box className={styles.logoIcon}>🛡️</Box>
              <Box component="span" className={styles.brandName}>API Guardian</Box>
            </Box>
            <Box component="h2" className={styles.tagline}>Reset Your Password</Box>
            <Box component="p" className={styles.description}>
              Don't worry, we'll help you get back into your account.
            </Box>
          </Box>
        </Box>

        {/* Form Section */}
        <Box className={styles.formSection}>
          <ForgotPassword />
        </Box>
      </Box>
    </Box>
  );
};

export default ForgotPasswordPage;
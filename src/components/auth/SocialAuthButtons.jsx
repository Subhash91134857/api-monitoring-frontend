import React from "react";
import { Button, Divider, Box } from "@mui/material";
import {
  Google as GoogleIcon,
  GitHub as GitHubIcon,
} from "@mui/icons-material";
import styles from "./SocialAuthButtons.module.css";

export const SocialAuthButtons = () => {
  const handleSocialLogin = (provider) => {
    // Implement social login logic here
    console.log(`Login with ${provider}`);
    // In production, redirect to OAuth provider
  };

  return (
    <Box>
      <Divider className={styles.divider}>or</Divider>

      <Box className={styles.socialButtons}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<GoogleIcon />}
          onClick={() => handleSocialLogin("google")}
          className={styles.socialButton}
        >
          Continue with Google
        </Button>

        <Button
          fullWidth
          variant="outlined"
          startIcon={<GitHubIcon />}
          onClick={() => handleSocialLogin("github")}
          className={styles.socialButton}
        >
          Continue with GitHub
        </Button>
      </Box>
    </Box>
  );
};

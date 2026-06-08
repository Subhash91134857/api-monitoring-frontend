// src/components/auth/ForgotPassword.jsx

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  Alert,
  CircularProgress,
} from "@mui/material";
import {
  Email as EmailIcon,
  ArrowBack as ArrowBackIcon,
} from "@mui/icons-material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { authService } from "../../services/auth.service";
import styles from "./ForgotPassword.module.css";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
});

export const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (values, { setSubmitting }) => {
    setError("");
    try {
      await authService.forgotPassword(values.email);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reset link");
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <Box className={styles.container}>
        <Typography variant="h4" className={styles.title}>
          Check Your Email
        </Typography>
        <Typography variant="body2" className={styles.subtitle}>
          We've sent a password reset link to your email address. Please check
          your inbox and follow the instructions.
        </Typography>
        <Link to="/login" className={styles.backLink}>
          <Button startIcon={<ArrowBackIcon />} className={styles.backButton}>
            Back to Login
          </Button>
        </Link>
      </Box>
    );
  }

  return (
    <Box className={styles.container}>
      <Typography variant="h4" className={styles.title}>
        Forgot Password?
      </Typography>
      <Typography variant="body2" className={styles.subtitle}>
        Enter your email address and we'll send you a link to reset your
        password.
      </Typography>

      {error && (
        <Alert
          severity="error"
          className={styles.errorAlert}
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      <Formik
        initialValues={{ email: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          isSubmitting,
        }) => (
          <Form className={styles.form}>
            <TextField
              fullWidth
              name="email"
              label="Email Address"
              placeholder="admin@company.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
              helperText={touched.email && errors.email}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon className={styles.inputIcon} />
                  </InputAdornment>
                ),
              }}
              className={styles.textField}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isSubmitting}
              className={styles.submitButton}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Send Reset Link"
              )}
            </Button>

            <Link to="/login" className={styles.backLink}>
              <Button
                startIcon={<ArrowBackIcon />}
                className={styles.backButton}
              >
                Back to Login
              </Button>
            </Link>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
} from "@mui/material";
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Business as BusinessIcon,
  Phone as PhoneIcon,
  Visibility,
  VisibilityOff,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
} from "@mui/icons-material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../context/AuthContext";
import styles from "./Register.module.css";

const steps = ["Account Info", "Personal Details", "Organization"];

const validationSchemas = [
  Yup.object({
    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .max(50, "Username must be less than 50 characters")
      .matches(
        /^[a-zA-Z0-9._-]+$/,
        "Username can only contain letters, numbers, dots, underscores and hyphens",
      )
      .required("Username is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(
        /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])/,
        "Password must contain at least one digit, one lowercase, one uppercase, and one special character",
      )
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
  }),
  Yup.object({
    firstName: Yup.string()
      .min(2, "First name must be at least 2 characters")
      .required("First name is required"),
    lastName: Yup.string()
      .min(2, "Last name must be at least 2 characters")
      .required("Last name is required"),
    phoneNumber: Yup.string().test(
      "phone-validation",
      "Invalid phone number format",
      (value) => {
        if (!value) return true;
        return /^\+?[0-9]{10,15}$/.test(value);
      },
    ),
  }),
  Yup.object({
    department: Yup.string().max(
      100,
      "Department must be less than 100 characters",
    ),
  }),
];

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formValues, setFormValues] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    department: "",
  });
  const validateCurrentStep = async (validateForm, values, setTouched) => {
    const errors = await validateForm();

    const stepFields = [
      ["username", "email", "password", "confirmPassword"],
      ["firstName", "lastName", "phoneNumber"],
      ["department"],
    ];

    const currentFields = stepFields[activeStep];

    const currentStepErrors = currentFields.filter((field) => errors[field]);

    if (currentStepErrors.length > 0) {
      const touchedFields = {};

      currentFields.forEach((field) => {
        touchedFields[field] = true;
      });

      setTouched(touchedFields);
      return false;
    }

    return true;
  };
  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (values) => {
    setError("");
    const payload = {
      username: values.username,
      email: values.email,
      password: values.password,
      firstName: values.firstName,
      lastName: values.lastName,
      phoneNumber: values.phoneNumber,
      department: values.department,
    };
    const result = await register(payload);
    console.log("Register result:", result);
    if (result.success) {
      navigate("/login");
    } else {
      setError(result.error || "Registration failed. Please try again.");
    }
  };

  return (
    <Box className={styles.registerContainer}>
      <Typography variant="h4" className={styles.title}>
        Create Account
      </Typography>
      <Typography variant="body2" className={styles.subtitle}>
        Start monitoring your APIs in minutes
      </Typography>

      <Stepper activeStep={activeStep} className={styles.stepper}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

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
        initialValues={formValues}
        validationSchema={validationSchemas[activeStep]}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          validateForm,
          setTouched,
          isSubmitting,
        }) => (
          <Form className={styles.form}>
            {activeStep === 0 && (
              <Box className={styles.stepContent}>
                <TextField
                  fullWidth
                  name="username"
                  label="Username"
                  placeholder="john_doe"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.username && errors.username}
                  helperText={touched.username && errors.username}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                  }}
                  className={styles.textField}
                />
                <TextField
                  fullWidth
                  name="email"
                  label="Email Address"
                  placeholder="john@company.com"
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
                <TextField
                  fullWidth
                  name="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && errors.password}
                  helperText={touched.password && errors.password}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  className={styles.textField}
                />
                <TextField
                  fullWidth
                  name="confirmPassword"
                  label="Confirm Password"
                  type={showPassword ? "text" : "password"}
                  value={values.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.confirmPassword && errors.confirmPassword}
                  helperText={touched.confirmPassword && errors.confirmPassword}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                  }}
                  className={styles.textField}
                />
              </Box>
            )}

            {activeStep === 1 && (
              <Box className={styles.stepContent}>
                <TextField
                  fullWidth
                  name="firstName"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                  }}
                  label="First Name"
                  placeholder="John"
                  value={values.firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.firstName && errors.firstName}
                  helperText={touched.firstName && errors.firstName}
                  className={styles.textField}
                />
                <TextField
                  fullWidth
                  name="lastName"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                  }}
                  label="Last Name"
                  placeholder="Doe"
                  value={values.lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.lastName && errors.lastName}
                  helperText={touched.lastName && errors.lastName}
                  className={styles.textField}
                />
                <TextField
                  fullWidth
                  name="phoneNumber"
                  label="Phone Number"
                  placeholder="+91 9113485706"
                  value={values.phoneNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phoneNumber && errors.phoneNumber}
                  helperText={touched.phoneNumber && errors.phoneNumber}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                  }}
                  className={styles.textField}
                />
              </Box>
            )}

            {activeStep === 2 && (
              <Box className={styles.stepContent}>
                <TextField
                  fullWidth
                  name="department"
                  label="Department"
                  placeholder="Engineering, Product, Sales, etc."
                  value={values.department}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.department && errors.department}
                  helperText={touched.department && errors.department}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BusinessIcon className={styles.inputIcon} />
                      </InputAdornment>
                    ),
                  }}
                  className={styles.textField}
                />
                <Alert severity="info" className={styles.infoAlert}>
                  By creating an account, you agree to our Terms of Service and
                  Privacy Policy. You'll receive a verification email to confirm
                  your account.
                </Alert>
              </Box>
            )}

            <Box className={styles.buttonGroup}>
              {activeStep > 0 && (
                <Button
                  onClick={handleBack}
                  startIcon={<ArrowBackIcon />}
                  className={styles.backButton}
                >
                  Back
                </Button>
              )}
              {activeStep < steps.length - 1 ? (
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  className={styles.nextButton}
                  onClick={async () => {
                    const isValid = await validateCurrentStep(
                      validateForm,
                      values,
                      setTouched,
                    );

                    if (isValid) {
                      handleNext();
                    }
                  }}
                >
                  Next
                </Button>
              ) : (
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
                    "Create Account"
                  )}
                </Button>
              )}
            </Box>

            <Box className={styles.loginPrompt}>
              <Typography variant="body2">
                Already have an account?{" "}
                <Link to="/login" className={styles.loginLink}>
                  Sign in
                </Link>
              </Typography>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

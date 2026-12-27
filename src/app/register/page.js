'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  Alert,
  Box,
  Button,
  TextField,
  Typography,
} from '@mui/material';

import AuthLayout from '../components/auth/AuthLayout';
import { useAuth } from '../context/AuthContext';

import styles from './register.module.css';

export default function RegisterPage() {
  const router = useRouter();

  const { register, isAuthenticated, loading } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace('/shop');
    }
  }, [loading, isAuthenticated, router]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);

    try {
      await register(formData);
      router.replace('/shop');
    } catch (err) {
      const validationErrors = err.response?.data?.errors;

      setError(
        validationErrors?.[0] ||
        err.response?.data?.message ||
        'Unable to create your account. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="JOIN OUR COMMUNITY"
      title="Create your account"
      description="Create an account and make every special moment more beautiful."
      footerText="Already have an account?"
      footerLinkText="Sign in"
      footerLinkHref="/login"
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        className={styles.form}
      >
        {error && (
          <Alert severity="error">
            {error}
          </Alert>
        )}

        <Box className={styles.fieldGroup}>
          <Typography className={styles.label}>
            Full Name
          </Typography>

          <TextField
            fullWidth
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            inputProps={{ maxLength: 60 }}
            required
          />
        </Box>

        <Box className={styles.fieldGroup}>
          <Typography className={styles.label}>
            Email Address
          </Typography>

          <TextField
            fullWidth
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </Box>

        <Box className={styles.fieldGroup}>
          <Typography className={styles.label}>
            Phone Number
          </Typography>

          <TextField
            fullWidth
            name="phone"
            type="tel"
            placeholder="e.g. 03001234567"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            required
          />
        </Box>

        <Box className={styles.fieldGroup}>
          <Typography className={styles.label}>
            Password
          </Typography>

          <TextField
            fullWidth
            name="password"
            type={showPasswords ? 'text' : 'password'}
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            inputProps={{ minLength: 8, maxLength: 128 }}
            required
          />
        </Box>

        <Box className={styles.fieldGroup}>
          <Typography className={styles.label}>
            Confirm Password
          </Typography>

          <TextField
            fullWidth
            name="confirmPassword"
            type={showPasswords ? 'text' : 'password'}
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />

          <Button
            type="button"
            size="small"
            color="inherit"
            className={styles.showPassword}
            onClick={() => setShowPasswords((prev) => !prev)}
          >
            {showPasswords ? 'Hide passwords' : 'Show passwords'}
          </Button>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          disabled={submitting || loading}
          className={styles.submitButton}
        >
          {submitting ? 'Creating account...' : 'Create Account'}
        </Button>
      </Box>
    </AuthLayout>
  );
}

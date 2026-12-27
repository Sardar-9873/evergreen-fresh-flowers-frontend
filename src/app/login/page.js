'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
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

import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();

  const { login, isAuthenticated, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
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
    setSubmitting(true);

    try {
      await login(formData);
      router.replace('/shop');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to login. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Sign in to your account"
      description="Welcome back! Enter your details to access your account."
      footerText="Don't have an account?"
      footerLinkText="Create account"
      footerLinkHref="/register"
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
          <Box className={styles.passwordHeading}>
            <Typography className={styles.label}>
              Password
            </Typography>
          </Box>

          <TextField
            fullWidth
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <Box className={styles.showPassword}>
            <Button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              size="small"
              color="inherit"
            >
              {showPassword ? 'Hide password' : 'Show password'}
            </Button>
          </Box>
        </Box>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          disabled={submitting || loading}
          className={styles.submitButton}
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </Button>
      </Box>
    </AuthLayout>
  );
}

'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
} from '@mui/material';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import styles from './NewsletterSection.module.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert('Thank you for your interest!');
    setEmail('');
  };

  return (
    <Box className={styles.section}>
      <Container maxWidth="md">
        <Box className={styles.content}>
          <Typography className={styles.eyebrow}>
            STAY IN BLOOM
          </Typography>

          <Typography component="h2" className={styles.title}>
            A Little Flower Inspiration in Your Inbox
          </Typography>

          <Typography className={styles.description}>
            Subscribe to receive beautiful updates, floral inspiration
            and special offers from Ever Green Fresh Flowers.
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            className={styles.form}
          >
            <TextField
              fullWidth
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              size="small"
              className={styles.input}
            />

            <Button
              type="submit"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              className={styles.button}
            >
              Subscribe
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

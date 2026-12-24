'use client';

import Link from 'next/link';
import { Box, Container, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import styles from './CTASection.module.css';

export default function CTASection() {
  return (
    <Box className={styles.section}>
      <Container maxWidth="md">
        <Box className={styles.content}>
          <Typography className={styles.eyebrow}>
            MAKE EVERY MOMENT SPECIAL
          </Typography>

          <Typography component="h2" className={styles.title}>
            Let Flowers Say It Beautifully.
          </Typography>

          <Typography className={styles.description}>
            Celebrate life's beautiful moments with thoughtfully
            arranged flowers from Ever Green Fresh Flowers.
          </Typography>

          <Button
            component={Link}
            href="/shop"
            variant="contained"
            className={styles.button}
            endIcon={<ArrowForwardIcon />}
          >
            Explore Our Collection
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

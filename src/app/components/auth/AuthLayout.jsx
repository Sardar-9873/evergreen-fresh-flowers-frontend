import Link from 'next/link';
import { Box, Typography } from '@mui/material';

import styles from './AuthLayout.module.css';

export default function AuthLayout({
  eyebrow,
  title,
  description,
  children,
  footerText,
  footerLinkText,
  footerLinkHref,
}) {
  return (
    <Box component="main" className={styles.page}>
      <Box className={styles.shell}>
        {/* Brand Panel */}
        <Box component="aside" className={styles.brandPanel}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandIcon}>✿</span>

            <span>
              <strong>Ever Green</strong>
              <small>FRESH FLOWERS</small>
            </span>
          </Link>

          <Box className={styles.visualCopy}>
            <Typography className={styles.visualEyebrow}>
              EVERY MOMENT, MADE SPECIAL
            </Typography>

            <Typography
              component="h1"
              variant="h2"
              className={styles.visualTitle}
            >
              Let flowers say what words cannot.
            </Typography>

            <Typography className={styles.visualDescription}>
              Discover beautiful blooms and thoughtful gifts
              made to bring happiness to every special moment.
            </Typography>
          </Box>

          <Typography className={styles.brandFootnote}>
            Thoughtfully crafted. Naturally beautiful.
          </Typography>

          <span className={styles.decorativeCircle} />
        </Box>

        {/* Form Panel */}
        <Box className={styles.formPanel}>
          <Box className={styles.formContent}>
            <Typography className={styles.formEyebrow}>
              {eyebrow}
            </Typography>

            <Typography
              component="h2"
              variant="h3"
              className={styles.formTitle}
            >
              {title}
            </Typography>

            <Typography className={styles.formDescription}>
              {description}
            </Typography>

            <Box className={styles.formSlot}>
              {children}
            </Box>

            <Box className={styles.formFooter}>
              <Typography>
                {footerText}{' '}
                <Link
                  href={footerLinkHref}
                  className={styles.footerLink}
                >
                  {footerLinkText}
                </Link>
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

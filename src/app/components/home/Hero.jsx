'use client';

import Link from 'next/link';

import {
    Box,
    Container,
    Typography,
    Button,
    Stack,
} from '@mui/material';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocalFloristOutlinedIcon from '@mui/icons-material/LocalFloristOutlined';

import styles from './Hero.module.css';

export default function Hero() {
    return (
        <Box component="section" className={styles.hero}>
            <Container maxWidth="xl">
                <Box className={styles.content}>
                    <Stack
                        direction="row"
                        sx={{
                            alignItems: 'center',
                            gap: 1,
                        }}
                        className={styles.eyebrow}
                    >
                        <LocalFloristOutlinedIcon fontSize="small" />
                        <Typography variant="overline">
                            FRESH FLOWERS, BEAUTIFUL MOMENTS
                        </Typography>
                    </Stack>

                    <Typography variant="h1" className={styles.heading}>
                        Bring Nature's
                        <br />
                        Beauty Into
                        <br />
                        <span>Every Moment.</span>
                    </Typography>

                    <Typography className={styles.description}>
                        Discover thoughtfully arranged fresh flowers
                        that make every occasion unforgettable.
                        Because every beautiful moment deserves flowers.
                    </Typography>

                    <Stack
                        direction="row"
                        alignItems="center"
                        className={styles.actions}
                    >
                        <Button
                            component={Link}
                            href="/shop"
                            variant="contained"
                            color="secondary"
                            endIcon={<ArrowForwardIcon />}
                            className={styles.cta}
                        >
                            Explore Flowers
                        </Button>
                    </Stack>

                    <Typography className={styles.note}>
                        Made with love. Delivered with care.
                    </Typography>
                </Box>
            </Container>

            <Box className={styles.decorativeCircle} />
        </Box>
    );
}

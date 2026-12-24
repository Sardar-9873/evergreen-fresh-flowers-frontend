'use client';

import Link from 'next/link';

import {
  Box,
  Container,
  Typography,
  Button,
} from '@mui/material';

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import styles from './CategorySection.module.css';

const categories = [
  {
    id: 1,
    name: 'Bouquets',
    description: 'Beautiful blooms for every occasion',
    image: '/images/categories/bouquets/bouqet-1.jpeg',
    href: '/shop?category=bouquets',
  },
  {
    id: 2,
    name: 'Flower Boxes',
    description: 'Elegant floral gifts beautifully arranged',
    image: '/images/categories/flower-boxes/flower-box-1.jpeg',
    href: '/shop?category=flower-boxes',
  },
  {
    id: 3,
    name: 'Room Décor',
    description: 'Transform spaces with floral beauty',
    image: '/images/categories/room-decors/room-decor-1.jpeg',
    href: '/shop?category=room-decors',
  },
  {
    id: 4,
    name: 'Flower Baskets',
    description: 'Thoughtful flowers in lovely baskets',
    image: '/images/categories/flower-baskets/flower-basket-1.jpeg',
    href: '/shop?category=flower-baskets',
  },
  {
    id: 5,
    name: 'Floral Wristbands',
    description: 'Delicate floral accessories for special days',
    image: '/images/categories/floral-wristbands/wristband-1.jpeg',
    href: '/shop?category=floral-wristbands',
  },
  {
    id: 6,
    name: 'Car Décor',
    description: 'Make every journey bloom beautifully',
    image: '/images/categories/car-decors/car-decor-1.jpeg',
    href: '/shop?category=car-decors',
  },
  {
    id: 7,
    name: 'Flower Garlands',
    description: 'Traditional floral elegance and charm',
    image: '/images/categories/flower-garlands/flower-garlands-1.jpeg',
    href: '/shop?category=flower-garlands',
  },
  {
    id: 8,
    name: 'Fresh Flowers',
    description: 'Fresh blooms to brighten every moment',
    image: '/images/categories/fresh-flowers/fresh-flowers-1.jpeg',
    href: '/shop?category=fresh-flowers',
  },
];

export default function CategorySection() {
  return (
    <Box component="section" className={styles.section}>
      <Container maxWidth="xl">

        <Box className={styles.sectionHeader}>
          <Box>
            <Typography className={styles.eyebrow}>
              FIND YOUR PERFECT BLOOM
            </Typography>

            <Typography variant="h2" className={styles.heading}>
              Shop by Category
            </Typography>

            <Typography className={styles.subtitle}>
              Explore our beautiful floral collections,
              thoughtfully arranged for every occasion
              and every special moment.
            </Typography>
          </Box>

          <Button
            component={Link}
            href="/shop"
            endIcon={<ArrowForwardIcon />}
            className={styles.viewAll}
          >
            View All Flowers
          </Button>
        </Box>

        <Box className={styles.categoryGrid}>
          {categories.map((category) => (
            <Link
              href={category.href}
              key={category.id}
              className={styles.categoryCard}
            >
              <Box
                className={styles.categoryImage}
                sx={{
                  backgroundImage: `url("${category.image}")`,
                }}
              />

              <Box className={styles.imageOverlay} />

              <Box className={styles.categoryContent}>
                <Typography className={styles.categoryName}>
                  {category.name}
                </Typography>

                <Typography className={styles.categoryDescription}>
                  {category.description}
                </Typography>

                <Box className={styles.explore}>
                  Explore Collection
                  <ArrowForwardIcon fontSize="small" />
                </Box>
              </Box>
            </Link>
          ))}
        </Box>

      </Container>
    </Box>
  );
}

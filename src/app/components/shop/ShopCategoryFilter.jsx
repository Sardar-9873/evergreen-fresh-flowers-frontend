'use client';

import { Box, Container, Button } from '@mui/material';

import styles from './ShopCategoryFilter.module.css';

const categories = [
  { label: 'All Flowers', value: 'all' },
  { label: 'Bouquets', value: 'bouquets' },
  { label: 'Flower Boxes', value: 'flower-boxes' },
  { label: 'Room Décor', value: 'room-decors' },
  { label: 'Flower Baskets', value: 'flower-baskets' },
  { label: 'Floral Wristbands', value: 'floral-wristbands' },
  { label: 'Car Décor', value: 'car-decors' },
  { label: 'Flower Garlands', value: 'flower-garlands' },
  { label: 'Fresh Flowers', value: 'fresh-flowers' },
  { label: 'Wedding Florals', value: 'wedding-florals' },
];

export default function ShopCategoryFilter({
  activeCategory,
  onCategoryChange,
}) {
  return (
    <Box className={styles.section}>
      <Container maxWidth="lg">
        <Box className={styles.filters}>
          {categories.map((category) => (
            <Button
              key={category.value}
              onClick={() => onCategoryChange(category.value)}
              className={`${styles.filterButton} ${activeCategory === category.value ? styles.active : ''
                }`}
            >
              {category.label}
            </Button>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

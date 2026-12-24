import { Box, Container, Grid, Typography } from '@mui/material';

import ProductCard from './ProductCard';
import styles from './ProductGrid.module.css';

export default function ProductGrid({ products }) {
  return (
    <Box className={styles.section}>
      <Container maxWidth="lg">
        <Box className={styles.header}>
          <Box>
            <Typography className={styles.eyebrow}>
              OUR COLLECTION
            </Typography>

            <Typography component="h2" className={styles.title}>
              Beautiful Blooms
            </Typography>
          </Box>

          <Typography className={styles.count}>
            {products.length} Products
          </Typography>
        </Box>

        {products.length > 0 ? (
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid
                key={product.id}
                size={{ xs: 6, sm: 4, md: 3 }}
              >
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography className={styles.empty}>
            No products found in this category.
          </Typography>
        )}
      </Container>
    </Box>
  );
}

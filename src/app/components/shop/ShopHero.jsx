import { Box, Container, Typography } from '@mui/material';
import styles from './ShopHero.module.css';

export default function ShopHero() {
  return (
    <Box className={styles.hero}>
      <Container maxWidth="lg">
        <Box className={styles.content}>
          <Typography className={styles.eyebrow}>
            OUR FLOWER COLLECTION
          </Typography>

          <Typography component="h1" className={styles.title}>
            Find the Perfect
            <br />
            Flowers for Every Moment.
          </Typography>

          <Typography className={styles.description}>
            Explore our beautiful collection of fresh flowers,
            handcrafted bouquets and thoughtful floral gifts.
          </Typography>

          <Typography className={styles.breadcrumb}>
            Home <span>/</span> Shop Flowers
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

import Image from 'next/image';
import Link from 'next/link';

import { Box, Card, Typography } from '@mui/material';

import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  return (
    <Card className={styles.card} elevation={0}>
      <Link
        href={`/shop/${product.slug}`}
        className={styles.productLink}
      >
        <Box className={styles.imageWrapper}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 25vw"
            className={styles.image}
          />
        </Box>

        <Box className={styles.content}>
          <Typography className={styles.category}>
            {product.category}
          </Typography>

          <Typography className={styles.name}>
            {product.name}
          </Typography>

          <Typography className={styles.price}>
            {product.price != null
              ? `Rs. ${product.price.toLocaleString('en-PK')} / ${product.unit}`
              : 'Price on request'}
          </Typography>

          <Typography className={styles.description}>
            {product.description}
          </Typography>
        </Box>
      </Link>
    </Card>
  );
}

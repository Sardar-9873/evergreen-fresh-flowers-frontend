'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Breadcrumbs,
  Stack,
  Divider,
} from '@mui/material';

import {
  Add,
  Remove,
  ShoppingCartOutlined,
  ArrowForward,
} from '@mui/icons-material';

import styles from './ProductDetails.module.css';

export default function ProductDetails({ product }) {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity((previous) => previous + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
  };

  const formattedPrice =
    product.price != null
      ? `Rs. ${product.price.toLocaleString('en-PK')}`
      : 'Price on request';

  return (
    <Box className={styles.page}>
      <Container maxWidth="lg">
        <Breadcrumbs className={styles.breadcrumbs}>
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Typography>{product.name}</Typography>
        </Breadcrumbs>

        <Box className={styles.productLayout}>
          <Box className={styles.imageWrapper}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.image}
            />
          </Box>

          <Box className={styles.details}>
            <Typography className={styles.category}>
              {product.category}
            </Typography>

            <Typography component="h1" className={styles.title}>
              {product.name}
            </Typography>

            <Typography className={styles.price}>
              {formattedPrice}
            </Typography>

            <Typography className={styles.unit}>
              {product.unit}
            </Typography>

            <Divider className={styles.divider} />

            <Typography className={styles.description}>
              {product.description}
            </Typography>

            <Stack className={styles.quantitySection}>
              <Typography className={styles.quantityLabel}>
                Quantity
              </Typography>

              <Stack direction="row" className={styles.quantityControl}>
                <IconButton
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Remove />
                </IconButton>

                <Typography className={styles.quantity}>
                  {quantity}
                </Typography>

                <IconButton
                  onClick={increaseQuantity}
                  aria-label="Increase quantity"
                >
                  <Add />
                </IconButton>
              </Stack>
            </Stack>

            <Stack className={styles.actions}>
              <Button
                variant="contained"
                startIcon={<ShoppingCartOutlined />}
                className={styles.cartButton}
                fullWidth
              >
                Add to Cart
              </Button>

              <Button
                variant="outlined"
                endIcon={<ArrowForward />}
                className={styles.orderButton}
                fullWidth
              >
                Order Now
              </Button>
            </Stack>

            <Typography className={styles.note}>
              Made with love. Delivered with care.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

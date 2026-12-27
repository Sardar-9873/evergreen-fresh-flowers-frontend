'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';

import {
    Box,
    Container,
    Typography,
    Button,
    IconButton,
    Paper,
    Divider,
    Stack,
} from '@mui/material';

import {
    Add,
    Remove,
    Delete,
    ShoppingBagOutlined,
    ArrowBack,
    ShoppingCartOutlined,
} from '@mui/icons-material';

import {
    selectCartItems,
    selectCartSubtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
} from '../redux/slices/cartSlice';

import styles from './cart.module.css';

export default function CartPage() {
    const dispatch = useDispatch();

    const cartItems = useSelector(selectCartItems);
    const subtotal = useSelector(selectCartSubtotal);

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const formatPrice = (price) =>
        `Rs. ${Number(price).toLocaleString('en-PK')}`;

    // Empty Cart
    if (cartItems.length === 0) {
        return (
            <Box className={styles.page}>
                <Container maxWidth="lg">
                    <Box className={styles.emptyCart}>
                        <Box className={styles.emptyIcon}>
                            <ShoppingBagOutlined />
                        </Box>

                        <Typography
                            component="h1"
                            className={styles.emptyTitle}
                        >
                            Your cart is empty
                        </Typography>

                        <Typography className={styles.emptyDescription}>
                            Looks like you haven't added anything to your
                            shopping bag yet. Discover our beautiful
                            flowers and find something special.
                        </Typography>

                        <Button
                            component={Link}
                            href="/shop"
                            variant="contained"
                            color="primary"
                            startIcon={<ShoppingCartOutlined />}
                            className={styles.shopButton}
                        >
                            Explore Flowers
                        </Button>
                    </Box>
                </Container>
            </Box>
        );
    }

    return (
        <Box className={styles.page}>
            <Container maxWidth="lg">

                {/* Page Header */}
                <Box className={styles.header}>
                    <Box>
                        <Typography
                            component="h1"
                            className={styles.title}
                        >
                            Shopping Cart
                        </Typography>

                        <Typography className={styles.subtitle}>
                            {totalItems}{' '}
                            {totalItems === 1 ? 'item' : 'items'} in
                            your shopping bag
                        </Typography>
                    </Box>

                    <Button
                        component={Link}
                        href="/shop"
                        startIcon={<ArrowBack />}
                        className={styles.continueButton}
                    >
                        Continue Shopping
                    </Button>
                </Box>

                {/* Cart Layout */}
                <Box className={styles.cartLayout}>

                    {/* Cart Items */}
                    <Box className={styles.itemsSection}>

                        <Box className={styles.itemsHeader}>
                            <Typography className={styles.sectionTitle}>
                                Your Items
                            </Typography>

                            <Button
                                color="error"
                                size="small"
                                startIcon={<Delete />}
                                onClick={() => dispatch(clearCart())}
                            >
                                Clear Cart
                            </Button>
                        </Box>

                        {cartItems.map((item) => (
                            <Paper
                                key={item.id}
                                elevation={0}
                                className={styles.cartItem}
                            >
                                {/* Product Image */}
                                <Box className={styles.productImage}>
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="120px"
                                        className={styles.image}
                                    />
                                </Box>

                                {/* Product Information */}
                                <Box className={styles.productInfo}>
                                    <Typography className={styles.productName}>
                                        {item.name}
                                    </Typography>

                                    <Typography className={styles.productSku}>
                                        SKU: {item.sku}
                                    </Typography>

                                    <Typography className={styles.productUnit}>
                                        {item.unit}
                                    </Typography>

                                    <Typography className={styles.mobilePrice}>
                                        {formatPrice(item.price)}
                                    </Typography>

                                    {/* Quantity Controls */}
                                    <Stack
                                        direction="row"
                                        className={styles.quantityControl}
                                    >
                                        <IconButton
                                            size="small"
                                            disabled={item.quantity <= 1}
                                            onClick={() =>
                                                dispatch(
                                                    decreaseQuantity(item.id)
                                                )
                                            }
                                            aria-label="Decrease quantity"
                                        >
                                            <Remove fontSize="small" />
                                        </IconButton>

                                        <Typography className={styles.quantity}>
                                            {item.quantity}
                                        </Typography>

                                        <IconButton
                                            size="small"
                                            onClick={() =>
                                                dispatch(
                                                    increaseQuantity(item.id)
                                                )
                                            }
                                            aria-label="Increase quantity"
                                        >
                                            <Add fontSize="small" />
                                        </IconButton>
                                    </Stack>
                                </Box>

                                {/* Price and Remove */}
                                <Box className={styles.productActions}>
                                    <Typography className={styles.itemTotal}>
                                        {formatPrice(
                                            Number(item.price) * item.quantity
                                        )}
                                    </Typography>

                                    <IconButton
                                        color="error"
                                        onClick={() =>
                                            dispatch(removeFromCart(item.id))
                                        }
                                        aria-label="Remove product"
                                        className={styles.removeButton}
                                    >
                                        <Delete />
                                    </IconButton>
                                </Box>
                            </Paper>
                        ))}
                    </Box>

                    {/* Order Summary */}
                    <Box className={styles.summarySection}>
                        <Paper
                            elevation={0}
                            className={styles.summaryCard}
                        >
                            <Typography className={styles.sectionTitle}>
                                Order Summary
                            </Typography>

                            <Divider className={styles.summaryDivider} />

                            <Box className={styles.summaryRow}>
                                <Typography>Subtotal</Typography>

                                <Typography>
                                    {formatPrice(subtotal)}
                                </Typography>
                            </Box>

                            <Box className={styles.summaryRow}>
                                <Typography>Delivery</Typography>

                                <Typography className={styles.deliveryText}>
                                    Calculated at checkout
                                </Typography>
                            </Box>

                            <Divider className={styles.summaryDivider} />

                            <Box className={styles.totalRow}>
                                <Typography>Estimated Total</Typography>

                                <Typography>
                                    {formatPrice(subtotal)}
                                </Typography>
                            </Box>


                            <Button
                                component={Link}
                                href="/checkout"
                                fullWidth
                                variant="contained"
                                color="primary"
                                className={styles.checkoutButton}
                            >
                                Proceed to Checkout
                            </Button>


                            <Typography className={styles.checkoutNote}>
                                Delivery charges will be calculated
                                during checkout.
                            </Typography>
                        </Paper>

                        {/* Shopping Note */}
                        <Box className={styles.secureNote}>
                            <ShoppingBagOutlined />

                            <Typography>
                                Beautiful flowers, thoughtfully delivered.
                            </Typography>
                        </Box>
                    </Box>

                </Box>
            </Container>
        </Box>
    );
}

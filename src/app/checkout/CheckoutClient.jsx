'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    Divider,
    FormControlLabel,
    Paper,
    Radio,
    RadioGroup,
    TextField,
    Typography,
} from '@mui/material';

import { ShoppingBagOutlined } from '@mui/icons-material';

import API from '../lib/api';
import { useAuth } from '../context/AuthContext';

import {
    selectCartItems,
    selectCartSubtotal,
    clearCart,
} from '../redux/slices/cartSlice';

import styles from './checkout.module.css';

// Reset component state on fresh navigation
export default function CheckoutClient({ isBuyNow }) {
    const { bfcacheId } = useRouter();

    return (
        <CheckoutContent
            key={`${bfcacheId}-${isBuyNow ? 'buy-now' : 'cart'}`}
            isBuyNow={isBuyNow}
        />
    );
}

function CheckoutContent({ isBuyNow }) {
    const dispatch = useDispatch();

    const { user, loading: authLoading } = useAuth();

    const cartItems = useSelector(selectCartItems);
    const subtotal = useSelector(selectCartSubtotal);

    const [buyNowItem, setBuyNowItem] = useState(null);
    const [buyNowLoading, setBuyNowLoading] = useState(isBuyNow);
    const [buyNowError, setBuyNowError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        area: '',
        city: '',
        province: '',
        postalCode: '',
        instructions: '',
    });

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [completedOrder, setCompletedOrder] = useState(null);

    // Prefill registered customer's information
    useEffect(() => {
        if (user) {
            setFormData((previous) => ({
                ...previous,
                name: user.name || previous.name,
                email: user.email || previous.email,
                phone: user.phone || previous.phone,
            }));
        }
    }, [user]);

    // Load Buy Now product
    useEffect(() => {
        if (!isBuyNow) {
            setBuyNowItem(null);
            setBuyNowError('');
            setBuyNowLoading(false);
            return;
        }

        let cancelled = false;

        const loadBuyNowProduct = async () => {
            setBuyNowLoading(true);
            setBuyNowError('');

            try {
                const saved = sessionStorage.getItem(
                    'evergreen-buy-now'
                );

                if (!saved) {
                    throw new Error('Buy Now session not found.');
                }

                const selection = JSON.parse(saved);

                if (!selection?.slug) {
                    throw new Error('Invalid product selection.');
                }

                const { data } = await API.get(
                    `/products/${encodeURIComponent(selection.slug)}`
                );

                const product = data.product;

                if (!product || product.price == null) {
                    throw new Error('Product is unavailable.');
                }

                if (cancelled) return;

                setBuyNowItem({
                    id: product._id,
                    sku: product.sku,
                    name: product.name,
                    slug: product.slug,
                    image: product.image,
                    price: product.price,
                    unit: product.unit,
                    quantity: Math.min(
                        99,
                        Math.max(
                            1,
                            Math.floor(Number(selection.quantity) || 1)
                        )
                    ),
                });

            } catch (err) {
                if (!cancelled) {
                    setBuyNowError(
                        err.response?.data?.message ||
                        err.message ||
                        'Unable to load selected product.'
                    );
                }
            } finally {
                if (!cancelled) {
                    setBuyNowLoading(false);
                }
            }
        };

        loadBuyNowProduct();

        return () => {
            cancelled = true;
        };
    }, [isBuyNow]);

    // Decide checkout items
    const checkoutItems = isBuyNow
        ? buyNowItem
            ? [buyNowItem]
            : []
        : cartItems;

    const checkoutSubtotal = checkoutItems.reduce(
        (total, item) =>
            total + Number(item.price || 0) * item.quantity,
        0
    );

    const formatPrice = (price) =>
        `Rs. ${Number(price || 0).toLocaleString('en-PK')}`;

    // Handle input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Place order
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (!checkoutItems.length) {
            setError('Your shopping cart is empty.');
            return;
        }

        setSubmitting(true);

        try {
            const payload = {
                customer: {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                },

                shippingAddress: {
                    address: formData.address,
                    area: formData.area,
                    city: formData.city,
                    province: formData.province,
                    postalCode: formData.postalCode,
                    instructions: formData.instructions,
                },

                items: checkoutItems.map((item) => ({
                    productId: item.id,
                    quantity: item.quantity,
                })),

                paymentMethod,

                // Preserve existing cart during Buy Now
                clearCartAfterOrder: !isBuyNow,
            };

            const { data } = await API.post('/orders', payload);

            if (isBuyNow) {
                sessionStorage.removeItem('evergreen-buy-now');
            } else {
                dispatch(clearCart());
            }

            setCompletedOrder(data.order);

        } catch (err) {
            console.error('Checkout Error:', err);

            const validationErrors = err.response?.data?.errors;

            setError(
                validationErrors?.join(' ') ||
                err.response?.data?.message ||
                'Unable to place your order. Please try again.'
            );

        } finally {
            setSubmitting(false);
        }
    };

    // Loading
    if (authLoading || buyNowLoading) {
        return (
            <Box className={styles.loading}>
                <CircularProgress color="primary" />
            </Box>
        );
    }

    // Buy Now error
    if (isBuyNow && buyNowError) {
        return (
            <Box className={styles.page}>
                <Container maxWidth="sm">
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {buyNowError}
                    </Alert>

                    <Button component={Link} href="/shop">
                        Return to Shop
                    </Button>
                </Container>
            </Box>
        );
    }

    // Order Confirmation
    if (completedOrder) {
        return (
            <Box className={styles.page}>
                <Container maxWidth="sm">
                    <Paper className={styles.successCard} elevation={0}>
                        <Typography
                            component="div"
                            className={styles.successIcon}
                        >
                            ✓
                        </Typography>

                        <Typography className={styles.successTitle}>
                            Order Placed Successfully!
                        </Typography>

                        <Typography className={styles.successDescription}>
                            Thank you for shopping with Ever Green Fresh
                            Flowers. Your order has been received.
                        </Typography>

                        <Divider className={styles.divider} />

                        <Box className={styles.confirmationDetails}>
                            <Typography>Order Number</Typography>

                            <Typography fontWeight={700}>
                                {completedOrder.orderNumber}
                            </Typography>
                        </Box>

                        <Box className={styles.confirmationDetails}>
                            <Typography>Payment Method</Typography>

                            <Typography fontWeight={600}>
                                {completedOrder.paymentMethod === 'cod'
                                    ? 'Cash on Delivery'
                                    : 'Easypaisa'}
                            </Typography>
                        </Box>

                        <Box className={styles.confirmationDetails}>
                            <Typography>Order Total</Typography>

                            <Typography fontWeight={700}>
                                {formatPrice(completedOrder.totalAmount)}
                            </Typography>
                        </Box>

                        <Button
                            component={Link}
                            href="/shop"
                            variant="contained"
                            fullWidth
                            className={styles.submitButton}
                        >
                            Continue Shopping
                        </Button>
                    </Paper>
                </Container>
            </Box>
        );
    }

    // Empty Cart
    if (!checkoutItems.length) {
        return (
            <Box className={styles.page}>
                <Container maxWidth="sm">
                    <Paper className={styles.emptyCard} elevation={0}>
                        <ShoppingBagOutlined className={styles.emptyIcon} />

                        <Typography className={styles.emptyTitle}>
                            Your cart is empty
                        </Typography>

                        <Button
                            component={Link}
                            href="/shop"
                            variant="contained"
                            color="primary"
                        >
                            Explore Flowers
                        </Button>
                    </Paper>
                </Container>
            </Box>
        );
    }

    return (
        <Box className={styles.page}>
            <Container maxWidth="lg">

                {/* Dynamic Checkout Heading */}
                <Box className={styles.header}>
                    <Typography component="h1" className={styles.title}>
                        {isBuyNow ? 'Buy Now' : 'Checkout'}
                    </Typography>

                    <Typography className={styles.subtitle}>
                        Complete your details and place your order.
                    </Typography>
                </Box>

                <Box className={styles.checkoutLayout}>

                    {/* Checkout Form */}
                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        className={styles.formSection}
                    >
                        {error && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {error}
                            </Alert>
                        )}

                        {/* Customer Information */}
                        <Paper className={styles.formCard} elevation={0}>
                            <Typography className={styles.sectionTitle}>
                                Customer Information
                            </Typography>

                            <Box className={styles.fieldGrid}>
                                <TextField
                                    fullWidth
                                    label="Full Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    inputProps={{ maxLength: 100 }}
                                />

                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Phone Number"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    inputProps={{ maxLength: 20 }}
                                />
                            </Box>
                        </Paper>

                        {/* Delivery Address */}
                        <Paper className={styles.formCard} elevation={0}>
                            <Typography className={styles.sectionTitle}>
                                Delivery Address
                            </Typography>

                            <Box className={styles.fieldGrid}>
                                <TextField
                                    fullWidth
                                    label="House / Street Address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Area / Locality"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="City"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Province"
                                    name="province"
                                    value={formData.province}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Postal Code (Optional)"
                                    name="postalCode"
                                    value={formData.postalCode}
                                    onChange={handleChange}
                                />

                                <TextField
                                    fullWidth
                                    label="Delivery Instructions (Optional)"
                                    name="instructions"
                                    value={formData.instructions}
                                    onChange={handleChange}
                                    multiline
                                    minRows={2}
                                    inputProps={{ maxLength: 500 }}
                                />
                            </Box>
                        </Paper>

                        {/* Payment Method */}
                        <Paper className={styles.formCard} elevation={0}>
                            <Typography className={styles.sectionTitle}>
                                Payment Method
                            </Typography>

                            <RadioGroup
                                value={paymentMethod}
                                onChange={(event) =>
                                    setPaymentMethod(event.target.value)
                                }
                                className={styles.paymentOptions}
                            >
                                <FormControlLabel
                                    value="cod"
                                    control={<Radio color="primary" />}
                                    label="Cash on Delivery"
                                />

                                <FormControlLabel
                                    value="easypaisa"
                                    disabled
                                    control={<Radio />}
                                    label="Easypaisa (Coming Soon)"
                                />
                            </RadioGroup>
                        </Paper>

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            disabled={submitting || !checkoutItems.length}
                            className={styles.submitButton}
                        >
                            {submitting
                                ? 'Placing Order...'
                                : 'Place Order'}
                        </Button>
                    </Box>

                    {/* Order Summary */}
                    <Box className={styles.summarySection}>
                        <Paper className={styles.summaryCard} elevation={0}>
                            <Typography className={styles.sectionTitle}>
                                Order Summary
                            </Typography>

                            <Divider className={styles.divider} />

                            {checkoutItems.map((item) => (
                                <Box
                                    key={item.id}
                                    className={styles.summaryItem}
                                >
                                    <Box className={styles.itemInfo}>
                                        <Typography className={styles.itemName}>
                                            {item.name}
                                        </Typography>

                                        <Typography className={styles.itemQuantity}>
                                            Qty: {item.quantity} × {formatPrice(item.price)}
                                        </Typography>
                                    </Box>

                                    <Typography className={styles.itemPrice}>
                                        {formatPrice(
                                            item.price * item.quantity
                                        )}
                                    </Typography>
                                </Box>
                            ))}

                            <Divider className={styles.divider} />

                            <Box className={styles.totalRow}>
                                <Typography>Subtotal</Typography>

                                <Typography>
                                    {formatPrice(checkoutSubtotal)}
                                </Typography>
                            </Box>

                            <Box className={styles.totalRow}>
                                <Typography>Delivery</Typography>

                                <Typography className={styles.deliveryText}>
                                    Calculated by server
                                </Typography>
                            </Box>

                            <Divider className={styles.divider} />

                            <Typography className={styles.summaryNote}>
                                Final delivery charges and order total will
                                be confirmed after submission.
                            </Typography>
                        </Paper>
                    </Box>

                </Box>
            </Container>
        </Box>
    );
}

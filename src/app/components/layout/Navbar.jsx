'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import {
    AppBar,
    Toolbar,
    Container,
    Box,
    Typography,
    Button,
    IconButton,
    Badge,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
} from '@mui/material';

import {
    ShoppingBagOutlined,
    Menu as MenuIcon,
    Close as CloseIcon,
} from '@mui/icons-material';

import { useSelector } from 'react-redux';

import { selectCartItemCount } from '../../redux/slices/cartSlice';

import { useAuth } from '../../context/AuthContext';

import styles from './Navbar.module.css';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop Flowers', href: '/shop' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const cartItemCount = useSelector(selectCartItemCount);

    const {
        user,
        isAuthenticated,
        loading: authLoading,
        logout,
    } = useAuth();

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    // Customer Logout
    const handleLogout = async () => {
        try {
            setLoggingOut(true);

            await logout();

            closeMobileMenu();
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            setLoggingOut(false);
        }
    };

    // Brand Logo
    const Brand = () => (
        <Link href="/" className={styles.brand}>
            <Image
                src="/images/evergreen-leaf-emblem.png"
                alt="Ever Green Flowers Logo"
                width={48}
                height={48}
                priority
                className={styles.brandLogo}
            />

            <Box>
                <Typography className={styles.brandName}>
                    Ever Green<span>.</span>
                </Typography>

                <Typography className={styles.brandSubtitle}>
                    FRESH FLOWERS
                </Typography>
            </Box>
        </Link>
    );

    return (
        <>
            {/* Announcement Bar */}
            <Box className={styles.announcement}>
                <Typography variant="caption">
                    BEAUTIFUL FLOWERS, THOUGHTFULLY DELIVERED
                </Typography>
            </Box>

            {/* Main Navbar */}
            <AppBar
                position="sticky"
                elevation={0}
                className={styles.appBar}
            >
                <Container maxWidth="xl">
                    <Toolbar
                        disableGutters
                        className={styles.toolbar}
                        sx={{
                            px: { xs: 1, sm: 2 },
                        }}
                    >
                        {/* Brand */}
                        <Brand />

                        {/* Desktop Navigation */}
                        <Box className={styles.desktopNav}>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    className={styles.navLink}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </Box>

                        {/* Navbar Actions */}
                        <Box className={styles.actions}>
                            {/* Shopping Cart */}
                            <IconButton
                                aria-label="Shopping cart"
                                className={styles.cartButton}
                                component={Link}
                                href="/cart"
                            >
                                <Badge
                                    badgeContent={cartItemCount}
                                    color="secondary"
                                    max={99}
                                >
                                    <ShoppingBagOutlined />
                                </Badge>
                            </IconButton>

                            {/* Desktop Authentication */}
                            <Box
                                sx={{
                                    display: {
                                        xs: 'none',
                                        md: 'flex',
                                    },
                                    alignItems: 'center',
                                    gap: 1.2,
                                }}
                            >
                                {/* Guest Customer */}
                                {!authLoading && !isAuthenticated && (
                                    <>
                                        <Button
                                            component={Link}
                                            href="/login"
                                            variant="outlined"
                                            sx={{
                                                height: 40,
                                                minWidth: 80,
                                                px: 2,
                                                borderRadius: '6px',
                                                borderColor: '#C5A253',
                                                color: '#F8F6F0',
                                                fontSize: 12,
                                                fontWeight: 600,
                                                '&:hover': {
                                                    borderColor: '#DCC58F',
                                                    color: '#DCC58F',
                                                    backgroundColor:
                                                        'rgba(255,255,255,0.06)',
                                                },
                                            }}
                                        >
                                            Login
                                        </Button>

                                        <Button
                                            component={Link}
                                            href="/register"
                                            variant="contained"
                                            sx={{
                                                height: 40,
                                                minWidth: 100,
                                                px: 2,
                                                borderRadius: '6px',
                                                backgroundColor: '#C5A253',
                                                color: '#17251B',
                                                fontSize: 12,
                                                fontWeight: 700,
                                                '&:hover': {
                                                    backgroundColor: '#DCC58F',
                                                },
                                            }}
                                        >
                                            Register
                                        </Button>
                                    </>
                                )}

                                {/* Logged-in Customer */}
                                {!authLoading && isAuthenticated && (
                                    <>
                                        {/* Customer Identity */}
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                mr: 0.5,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 34,
                                                    height: 34,
                                                    borderRadius: '50%',
                                                    backgroundColor: '#C5A253',
                                                    color: '#17251B',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontWeight: 700,
                                                    fontSize: 15,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {user?.name
                                                    ?.charAt(0)
                                                    ?.toUpperCase()}
                                            </Box>

                                            <Box>
                                                <Typography
                                                    sx={{
                                                        color: '#DCC58F',
                                                        fontSize: 9,
                                                        letterSpacing: 1,
                                                        lineHeight: 1.4,
                                                    }}
                                                >
                                                    WELCOME BACK
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: '#FFFFFF',
                                                        fontSize: 13,
                                                        fontWeight: 600,
                                                        lineHeight: 1.4,
                                                    }}
                                                >
                                                    {user?.name?.split(' ')[0]}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        {/* Logout */}
                                        <Button
                                            variant="outlined"
                                            onClick={handleLogout}
                                            disabled={loggingOut}
                                            sx={{
                                                height: 40,
                                                minWidth: 85,
                                                px: 2,
                                                borderRadius: '6px',
                                                borderColor: '#C5A253',
                                                color: '#F8F6F0',
                                                fontSize: 12,
                                                fontWeight: 600,
                                                '&:hover': {
                                                    borderColor: '#DCC58F',
                                                    color: '#DCC58F',
                                                    backgroundColor:
                                                        'rgba(255,255,255,0.06)',
                                                },
                                            }}
                                        >
                                            {loggingOut
                                                ? 'Please wait...'
                                                : 'Logout'}
                                        </Button>
                                    </>
                                )}
                            </Box>

                            {/* Shop Now */}
                            <Button
                                variant="contained"
                                color="secondary"
                                component={Link}
                                href="/shop"
                                className={styles.shopButton}
                                sx={{
                                    height: 40,
                                    minWidth: 110,
                                }}
                            >
                                Shop Now
                            </Button>

                            {/* Mobile Menu Button */}
                            <IconButton
                                className={styles.menuButton}
                                onClick={() => setMobileOpen(true)}
                                aria-label="Open navigation menu"
                            >
                                <MenuIcon />
                            </IconButton>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={closeMobileMenu}
            >
                <Box className={styles.drawer}>

                    {/* Drawer Header */}
                    <Box className={styles.drawerHeader}>
                        <Brand />

                        <IconButton
                            onClick={closeMobileMenu}
                            aria-label="Close menu"
                        >
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    {/* Navigation Links */}
                    <List>
                        {navLinks.map((link) => (
                            <ListItem
                                key={link.label}
                                disablePadding
                            >
                                <ListItemButton
                                    component={Link}
                                    href={link.href}
                                    onClick={closeMobileMenu}
                                >
                                    <ListItemText primary={link.label} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>

                    {/* Mobile Authentication Actions */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1.5,
                            mt: 2,
                        }}
                    >
                        {/* Guest Customer */}
                        {!authLoading && !isAuthenticated && (
                            <>
                                <Button
                                    fullWidth
                                    component={Link}
                                    href="/login"
                                    variant="outlined"
                                    onClick={closeMobileMenu}
                                    sx={{
                                        height: 44,
                                        borderColor: '#173D2B',
                                        color: '#173D2B',
                                        '&:hover': {
                                            borderColor: '#A8873D',
                                            backgroundColor: '#F8F6F0',
                                        },
                                    }}
                                >
                                    Login
                                </Button>

                                <Button
                                    fullWidth
                                    component={Link}
                                    href="/register"
                                    variant="contained"
                                    color="secondary"
                                    onClick={closeMobileMenu}
                                    sx={{
                                        height: 44,
                                    }}
                                >
                                    Register
                                </Button>
                            </>
                        )}

                        {/* Logged-in Customer */}
                        {!authLoading && isAuthenticated && (
                            <>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 1.5,
                                        py: 1,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 35,
                                            height: 35,
                                            borderRadius: '50%',
                                            backgroundColor: '#C5A253',
                                            color: '#17251B',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 700,
                                        }}
                                    >
                                        {user?.name
                                            ?.charAt(0)
                                            ?.toUpperCase()}
                                    </Box>

                                    <Typography
                                        sx={{
                                            color: '#173D2B',
                                            fontWeight: 600,
                                        }}
                                    >
                                        Hello, {user?.name?.split(' ')[0]}
                                    </Typography>
                                </Box>

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    onClick={handleLogout}
                                    disabled={loggingOut}
                                    sx={{
                                        height: 44,
                                        borderColor: '#173D2B',
                                        color: '#173D2B',
                                        '&:hover': {
                                            borderColor: '#A8873D',
                                            backgroundColor: '#F8F6F0',
                                        },
                                    }}
                                >
                                    {loggingOut
                                        ? 'Logging out...'
                                        : 'Logout'}
                                </Button>
                            </>
                        )}

                        {/* Mobile Shop Button */}
                        <Button
                            fullWidth
                            variant="contained"
                            color="secondary"
                            component={Link}
                            href="/shop"
                            onClick={closeMobileMenu}
                            sx={{
                                height: 44,
                            }}
                        >
                            Shop Now
                        </Button>
                    </Box>
                </Box>
            </Drawer>
        </>
    );
}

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

import styles from './Navbar.module.css';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop Flowers', href: '/shop' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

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
            <Box className={styles.announcement}>
                <Typography variant="caption">
                    BEAUTIFUL FLOWERS, THOUGHTFULLY DELIVERED
                </Typography>
            </Box>

            <AppBar position="sticky" elevation={0} className={styles.appBar}>
                <Container maxWidth="xl">
                    <Toolbar disableGutters className={styles.toolbar}>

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

                        {/* Actions */}
                        <Box className={styles.actions}>
                            <IconButton
                                aria-label="Shopping cart"
                                className={styles.cartButton}
                                component={Link}
                                href="/cart"
                            >
                                <Badge badgeContent={0} color="secondary">
                                    <ShoppingBagOutlined />
                                </Badge>
                            </IconButton>

                            <Button
                                variant="contained"
                                color="secondary"
                                component={Link}
                                href="/shop"
                                className={styles.shopButton}
                            >
                                Shop Now
                            </Button>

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
                    <Box className={styles.drawerHeader}>
                        <Brand />

                        <IconButton
                            onClick={closeMobileMenu}
                            aria-label="Close menu"
                        >
                            <CloseIcon />
                        </IconButton>
                    </Box>

                    <List>
                        {navLinks.map((link) => (
                            <ListItem key={link.label} disablePadding>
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

                    <Button
                        fullWidth
                        variant="contained"
                        color="secondary"
                        component={Link}
                        href="/shop"
                        onClick={closeMobileMenu}
                    >
                        Shop Now
                    </Button>
                </Box>
            </Drawer>
        </>
    );
}

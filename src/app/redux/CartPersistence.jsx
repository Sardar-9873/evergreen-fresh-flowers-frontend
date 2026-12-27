'use client';

import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import API from '../lib/api';
import { useAuth } from '../context/AuthContext';

import {
    setCart,
    selectCartItems,
} from './slices/cartSlice';

const GUEST_CART_KEY = 'evergreen-guest-cart';
const LEGACY_CART_KEY = 'evergreen-cart';

// Read and validate locally saved guest cart
function getGuestCart() {
    try {
        const saved =
            localStorage.getItem(GUEST_CART_KEY) ||
            localStorage.getItem(LEGACY_CART_KEY);

        if (!saved) return [];

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) return [];

        return parsed
            .filter((item) =>
                /^[a-f\d]{24}$/i.test(String(item.id || ''))
            )
            .map((item) => ({
                ...item,
                id: String(item.id),
                quantity: Math.min(
                    99,
                    Math.max(
                        1,
                        Math.floor(Number(item.quantity) || 1)
                    )
                ),
            }));
    } catch (error) {
        console.error('Guest cart restore failed:', error);
        return [];
    }
}

// Convert MongoDB cart into Redux cart format
function formatServerCart(items) {
    return (items || [])
        .filter((item) => item.product)
        .map((item) => ({
            id: item.product._id,
            sku: item.product.sku,
            name: item.product.name,
            slug: item.product.slug,
            image: item.product.image,
            price: item.product.price,
            unit: item.product.unit,
            quantity: item.quantity,
        }));
}

// Merge guest cart with MongoDB cart ONCE
function mergeGuestCart(serverItems, guestItems) {
    const mergedItems = serverItems.map((item) => ({
        ...item,
    }));

    guestItems.forEach((guestItem) => {
        const existingItem = mergedItems.find(
            (item) => item.id === guestItem.id
        );

        if (existingItem) {
            existingItem.quantity = Math.min(
                99,
                existingItem.quantity + guestItem.quantity
            );
        } else {
            mergedItems.push(guestItem);
        }
    });

    return mergedItems;
}

export default function CartPersistence() {
    const dispatch = useDispatch();
    const items = useSelector(selectCartItems);

    const {
        user,
        isAuthenticated,
        loading: authLoading,
    } = useAuth();

    const [initialized, setInitialized] = useState(false);

    // Tracks authentication transitions during this app session
    const previousAuthRef = useRef(null);

    // Indicates that guest cart needs to be synced after login
    const pendingGuestMergeRef = useRef(false);

    // Restore cart
    useEffect(() => {
        if (authLoading) return;

        let cancelled = false;

        const initializeCart = async () => {
            setInitialized(false);

            // Logout transition: preserve customer's cart as guest cart
            if (
                previousAuthRef.current === true &&
                !isAuthenticated
            ) {
                try {
                    localStorage.setItem(
                        GUEST_CART_KEY,
                        JSON.stringify(items)
                    );

                    localStorage.removeItem(LEGACY_CART_KEY);
                } catch (error) {
                    console.error('Cart preservation failed:', error);
                }

                previousAuthRef.current = false;
                pendingGuestMergeRef.current = false;
                setInitialized(true);

                return;
            }

            // Guest customer
            if (!isAuthenticated) {
                const guestItems = getGuestCart();

                if (!cancelled) {
                    previousAuthRef.current = false;
                    pendingGuestMergeRef.current = false;

                    dispatch(setCart(guestItems));
                    setInitialized(true);
                }

                return;
            }

            // Logged-in customer
            try {
                const guestItems = getGuestCart();

                // MongoDB is the source of truth for logged-in customers
                const { data } = await API.get('/cart');

                if (cancelled) return;

                const serverItems = formatServerCart(
                    data.cart.items
                );

                // Merge any pending guest cart with server cart
                const mergedItems = mergeGuestCart(
                    serverItems,
                    guestItems
                );

                pendingGuestMergeRef.current =
                    guestItems.length > 0;

                previousAuthRef.current = true;

                // Remove the old shared storage key
                localStorage.removeItem(LEGACY_CART_KEY);

                dispatch(setCart(mergedItems));
                setInitialized(true);

            } catch (error) {
                if (cancelled) return;

                console.error(
                    'Cart initialization failed:',
                    error
                );

                // Do not overwrite MongoDB cart when loading fails
                setInitialized(false);
            }
        };

        initializeCart();

        return () => {
            cancelled = true;
        };
    }, [
        authLoading,
        isAuthenticated,
        user?._id,
        user?.id,
        dispatch,
    ]);

    // Persist guest cart or sync authenticated cart
    useEffect(() => {
        if (!initialized) return;

        // Guest: localStorage only
        if (!isAuthenticated) {
            try {
                localStorage.setItem(
                    GUEST_CART_KEY,
                    JSON.stringify(items)
                );

                localStorage.removeItem(LEGACY_CART_KEY);
            } catch (error) {
                console.error('Guest cart save failed:', error);
            }

            return;
        }

        // Logged-in: MongoDB synchronization
        const timer = setTimeout(async () => {
            try {
                await API.put('/cart', {
                    items: items.map((item) => ({
                        productId: item.id,
                        quantity: item.quantity,
                    })),
                });

                // Remove guest cart only after successful merge sync
                if (pendingGuestMergeRef.current) {
                    localStorage.removeItem(GUEST_CART_KEY);
                    pendingGuestMergeRef.current = false;
                }

            } catch (error) {
                console.error(
                    'Cart synchronization failed:',
                    error
                );
            }
        }, 400);

        return () => clearTimeout(timer);

    }, [items, initialized, isAuthenticated]);

    return null;
}

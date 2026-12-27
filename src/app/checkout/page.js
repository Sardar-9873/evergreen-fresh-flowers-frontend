import { Suspense } from 'react';

import CheckoutClient from './CheckoutClient';
import styles from './checkout.module.css';

// Dynamic browser title
export async function generateMetadata({ searchParams }) {
    const params = await searchParams;

    const isBuyNow = params.mode === 'buy-now';

    return {
        title: isBuyNow
            ? 'Buy Now | Ever Green Fresh Flowers'
            : 'Checkout | Ever Green Fresh Flowers',
    };
}

// Resolve checkout mode inside Suspense
async function CheckoutMode({ searchParams }) {
    const params = await searchParams;

    const isBuyNow = params.mode === 'buy-now';

    return <CheckoutClient isBuyNow={isBuyNow} />;
}

function CheckoutFallback() {
    return (
        <BoxFallback />
    );
}

function BoxFallback() {
    return (
        <div className={styles.loading}>
            Loading checkout...
        </div>
    );
}

export default function CheckoutPage({ searchParams }) {
    return (
        <Suspense fallback={<CheckoutFallback />}>
            <CheckoutMode searchParams={searchParams} />
        </Suspense>
    );
}

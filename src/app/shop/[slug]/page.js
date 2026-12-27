import { cacheLife } from 'next/cache';
import { notFound } from 'next/navigation';

import ProductDetails from '../../components/shop/ProductDetails';

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:5000/api';

// Fetch all product slugs at build time
export async function generateStaticParams() {
    const response = await fetch(
        `${API_URL}/products?limit=100`,
        { cache: 'no-store' }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch product slugs.');
    }

    const data = await response.json();

    return data.products.map((product) => ({
        slug: product.slug,
    }));
}

// Cached product data
async function getProduct(slug) {
    'use cache';

    cacheLife('thirtyMinutes');

    const response = await fetch(
        `${API_URL}/products/${encodeURIComponent(slug)}`
    );

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error('Failed to fetch product.');
    }

    const data = await response.json();

    return data.product;
}

// Dynamic SEO Metadata
export async function generateMetadata({ params }) {
    const { slug } = await params;

    const product = await getProduct(slug);

    if (!product) {
        return {
            title: 'Product Not Found | Ever Green Fresh Flowers',
        };
    }

    return {
        title: `${product.name} | Ever Green Fresh Flowers`,
        description: product.description,
    };
}

// Product Page
export default async function ProductPage({ params }) {
    const { slug } = await params;

    const product = await getProduct(slug);

    if (!product) {
        notFound();
    }

    return (
        <main>
            <ProductDetails product={product} />
        </main>
    );
}

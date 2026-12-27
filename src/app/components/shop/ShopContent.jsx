import { cacheLife } from 'next/cache';

import ShopContentClient from './ShopContentClient';

const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:5000/api';

const validCategories = [
    'bouquets',
    'flower-boxes',
    'room-decors',
    'flower-baskets',
    'floral-wristbands',
    'car-decors',
    'flower-garlands',
    'fresh-flowers',
    'wedding-florals',
];

// Fetch and cache products
async function getProducts(page, category) {
    'use cache';

    cacheLife('thirtyMinutes');

    const params = new URLSearchParams({
        page: String(page),
        limit: '24',
    });

    if (category !== 'all') {
        params.set('category', category);
    }

    const response = await fetch(
        `${API_URL}/products?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch products.');
    }

    return response.json();
}

export default async function ShopContent({ searchParams }) {
    const resolvedParams = await searchParams;

    const categoryFromUrl =
        typeof resolvedParams.category === 'string'
            ? resolvedParams.category
            : '';

    const activeCategory = validCategories.includes(categoryFromUrl)
        ? categoryFromUrl
        : 'all';

    const pageNumber = Number(resolvedParams.page);

    const currentPage =
        Number.isInteger(pageNumber) && pageNumber > 0
            ? pageNumber
            : 1;

    const data = await getProducts(currentPage, activeCategory);

    return (
        <ShopContentClient
            products={data.products}
            pagination={data.pagination}
            activeCategory={activeCategory}
            currentPage={currentPage}
        />
    );
}

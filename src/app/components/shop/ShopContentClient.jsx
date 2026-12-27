'use client';

import { useRouter, useSearchParams } from 'next/navigation';

import {
    Box,
    Pagination,
} from '@mui/material';

import ShopCategoryFilter from './ShopCategoryFilter';
import ProductGrid from './ProductGrid';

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

function mixProductsByCategory(products) {
    const groupedProducts = validCategories.map((category) =>
        products.filter(
            (product) => product.categoryValue === category
        )
    );

    const mixedProducts = [];

    const maxLength = Math.max(
        ...groupedProducts.map((group) => group.length),
        0
    );

    for (let i = 0; i < maxLength; i++) {
        groupedProducts.forEach((group) => {
            if (group[i]) {
                mixedProducts.push(group[i]);
            }
        });
    }

    return mixedProducts;
}

export default function ShopContentClient({
    products,
    pagination,
    activeCategory,
    currentPage,
}) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleCategoryChange = (category) => {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete('page');

        if (category === 'all') {
            params.delete('category');
        } else {
            params.set('category', category);
        }

        const query = params.toString();

        router.replace(
            query ? `/shop?${query}` : '/shop',
            { scroll: false }
        );
    };

    const handlePageChange = (event, page) => {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        if (page === 1) {
            params.delete('page');
        } else {
            params.set('page', String(page));
        }

        const query = params.toString();

        router.replace(
            query ? `/shop?${query}` : '/shop',
            { scroll: true }
        );
    };

    const displayedProducts =
        activeCategory === 'all'
            ? mixProductsByCategory(products)
            : products;

    return (
        <>
            <ShopCategoryFilter
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
            />

            <ProductGrid products={displayedProducts} />

            {pagination.totalPages > 1 && (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        py: 5,
                    }}
                >
                    <Pagination
                        count={pagination.totalPages}
                        page={currentPage}
                        onChange={handlePageChange}
                        color="primary"
                        shape="rounded"
                    />
                </Box>
            )}
        </>
    );
}

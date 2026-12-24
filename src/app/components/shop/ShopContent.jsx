'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import ShopCategoryFilter from './ShopCategoryFilter';
import ProductGrid from './ProductGrid';

import products from '../../data/products';

const validCategories = [
  'bouquets',
  'flower-boxes',
  'room-decors',
  'flower-baskets',
  'floral-wristbands',
  'car-decors',
  'flower-garlands',
  'fresh-flowers',
];

function mixProductsByCategory(products) {
  const categories = [
    'bouquets',
    'flower-boxes',
    'room-decors',
    'flower-baskets',
    'floral-wristbands',
    'car-decors',
    'flower-garlands',
    'fresh-flowers',
  ];

  const groupedProducts = categories.map((category) =>
    products.filter((product) => product.categoryValue === category)
  );

  const mixedProducts = [];
  const maxLength = Math.max(
    ...groupedProducts.map((group) => group.length)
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


export default function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryFromUrl = searchParams.get('category');

  const activeCategory = validCategories.includes(categoryFromUrl)
    ? categoryFromUrl
    : 'all';

  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }

    const query = params.toString();

    router.replace(query ? `/shop?${query}` : '/shop', {
      scroll: false,
    });
  };

  const filteredProducts =
    activeCategory === 'all'
      ? mixProductsByCategory(products)
      : products.filter(
        (product) => product.categoryValue === activeCategory
      );

  return (
    <>
      <ShopCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      <ProductGrid products={filteredProducts} />
    </>
  );
}

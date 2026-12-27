import { Suspense } from 'react';

import ShopHero from '../components/shop/ShopHero';
import ShopContent from '../components/shop/ShopContent';

export const metadata = {
  title: 'Shop | Ever Green Fresh Flowers',
  description:
    'Explore beautiful bouquets, flower boxes, fresh flowers and thoughtful floral gifts at Ever Green Fresh Flowers.',
};

export default function ShopPage({ searchParams }) {
  return (
    <main>
      <ShopHero />

      <Suspense fallback={<p>Loading beautiful flowers...</p>}>
        <ShopContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

import { notFound } from 'next/navigation';
import products from '../../data/products';
import ProductDetails from '../../components/shop/ProductDetails';

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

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

export default async function ProductPage({ params }) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <ProductDetails product={product} />
    </main>
  );
}

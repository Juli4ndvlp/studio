import { products } from '@/lib/data';
import ProductClientPage from '@/components/ProductClientPage';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

type Props = {
  params: { id: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find(p => p.id === params.id);
  if (!product) {
    return {
      title: 'Product not found',
    }
  }

  return {
    title: `${product.name} | DressWave`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);
  
  if (!product) {
    notFound();
  }
  
  return <ProductClientPage product={product} />;
}

export async function generateStaticParams() {
  return products.map(product => ({
    id: product.id,
  }));
}

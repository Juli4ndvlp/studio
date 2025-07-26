"use client";

import { useState, useEffect } from 'react';
import { recommendSimilarItems } from '@/ai/flows/recommend-similar-items';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { ProductCard } from './ProductCard';
import { Skeleton } from './ui/skeleton';

export default function RecommendedItems({ currentItem }: { currentItem: Product }) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        const historyString = localStorage.getItem('dresswave_browsing_history') || '[]';
        const history: string[] = JSON.parse(historyString);

        const updatedHistory = [...new Set([currentItem.name, ...history])].slice(0, 10);
        localStorage.setItem('dresswave_browsing_history', JSON.stringify(updatedHistory));

        const result = await recommendSimilarItems({
          browsingHistory: updatedHistory.join(', '),
          currentItem: currentItem.name,
        });

        if (result.recommendedItems) {
            const recommendedNames = result.recommendedItems.split(',').map(name => name.trim());
            const recommendedProducts = products
              .filter(p => recommendedNames.includes(p.name) && p.id !== currentItem.id)
              .slice(0, 3);
            setRecommendations(recommendedProducts);
        }
      } catch (error) {
        console.error("Failed to fetch recommendations:", error);
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [currentItem]);

  if (loading) {
    return (
      <div className="mt-16 md:mt-24">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-full">
              <CardSkeleton />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 md:mt-24">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">You Might Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

const CardSkeleton = () => (
    <div className="flex flex-col space-y-3">
        <Skeleton className="h-[350px] w-full rounded-lg" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-2/5" />
        </div>
    </div>
)

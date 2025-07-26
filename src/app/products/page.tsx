"use client";

import { useState, useMemo, useCallback } from 'react';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';
import { ProductFilters } from '@/components/ProductFilters';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export default function ProductsPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortOption, setSortOption] = useState('newest');

  const allCategories = useMemo(() => [...new Set(products.map(p => p.category))], []);
  const allSizes = useMemo(() => [...new Set(products.flatMap(p => p.sizes))], []);
  const allColors = useMemo(() => [...new Set(products.flatMap(p => p.colors))], []);

  const clearFilters = useCallback(() => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange([0, 200]);
    setSortOption('newest');
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const sizeMatch = selectedSizes.length === 0 || product.sizes.some(size => selectedSizes.includes(size));
      const colorMatch = selectedColors.length === 0 || product.colors.some(color => selectedColors.includes(color));
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      return categoryMatch && sizeMatch && colorMatch && priceMatch;
    });

    switch (sortOption) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        // Assuming products are already somewhat sorted by newness, or we can use the isNew flag
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }
    
    return filtered;
  }, [selectedCategories, selectedSizes, selectedColors, priceRange, sortOption]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl lg:text-5xl font-extrabold font-headline tracking-tight">Explore Our Collection</h1>
        <p className="mt-2 max-w-2xl mx-auto text-lg text-muted-foreground">
          Inspired by the street, designed for comfort. The new wave of urban fashion.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
        <aside className="hidden lg:block">
          <ProductFilters
            categories={allCategories}
            sizes={allSizes}
            colors={allColors}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            selectedSizes={selectedSizes}
            setSelectedSizes={setSelectedSizes}
            selectedColors={selectedColors}
            setSelectedColors={setSelectedColors}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            clearFilters={clearFilters}
          />
        </aside>
        <main className="lg:col-span-3">
          <div className="flex justify-between items-center border-b pb-4 mb-6">
            <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
            <Select value={sortOption} onValueChange={setSortOption}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold">No products found</h2>
                <p className="text-muted-foreground mt-2">Try adjusting your filters or clearing them to see all products.</p>
                <Button onClick={clearFilters} className="mt-4">Clear Filters</Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from 'react';
import type { Product } from '@/lib/types';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';
import RecommendedItems from './RecommendedItems';
import { Star } from 'lucide-react';

export default function ProductClientPage({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);

  useEffect(() => {
    const historyString = localStorage.getItem('dresswave_browsing_history') || '[]';
    let history: string[] = [];
    try {
        history = JSON.parse(historyString);
    } catch {
        history = [];
    }
    const updatedHistory = [...new Set([product.name, ...history])].slice(0, 10);
    localStorage.setItem('dresswave_browsing_history', JSON.stringify(updatedHistory));
  }, [product.name]);

  const handleAddToCart = () => {
    addItem(product, 1, selectedSize, selectedColor);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <Carousel className="w-full">
          <CarouselContent>
            {product.images.map((img, index) => (
              <CarouselItem key={index}>
                <div className="aspect-square relative rounded-lg overflow-hidden">
                  <Image src={img} alt={`${product.name} image ${index + 1}`} fill className="object-cover" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        <div className="flex flex-col">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">{product.name}</h1>
          <p className="text-2xl lg:text-3xl font-bold text-primary mt-2">${product.price.toFixed(2)}</p>
          <div className="flex items-center gap-1 mt-2">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
            <span className="text-sm text-muted-foreground ml-2">(123 reviews)</span>
          </div>

          <p className="mt-4 text-muted-foreground text-base leading-relaxed">{product.description}</p>
          
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Select Size</h3>
            <RadioGroup value={selectedSize} onValueChange={setSelectedSize} className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <div key={size}>
                  <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                  <Label htmlFor={`size-${size}`} className="flex items-center justify-center rounded-md border-2 p-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground cursor-pointer data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
                    {size}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Select Color</h3>
             <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="flex flex-wrap gap-3">
              {product.colors.map((color) => (
                <div key={color}>
                  <RadioGroupItem value={color} id={`color-${color}`} className="sr-only" />
                  <Label htmlFor={`color-${color}`} className="h-8 w-8 rounded-full border-2 flex items-center justify-center cursor-pointer data-[state=checked]:border-primary" style={{ backgroundColor: color.toLowerCase() }} title={color}>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <Button onClick={handleAddToCart} size="lg" className="mt-8 w-full" style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' }}>
            Add to Cart
          </Button>
        </div>
      </div>
      <RecommendedItems currentItem={product} />
    </div>
  );
}

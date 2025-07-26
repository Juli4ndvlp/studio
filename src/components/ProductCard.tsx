import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { Product } from '@/lib/types';
import { Badge } from './ui/badge';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group">
      <Card className="w-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        <CardContent className="p-0 relative">
          <div className="aspect-[4/5] overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && <Badge>New</Badge>}
            {product.onSale && <Badge variant="destructive">Sale</Badge>}
          </div>
        </CardContent>
        <CardFooter className="p-4 flex-col items-start flex-grow">
          <h3 className="font-semibold text-lg leading-tight">{product.name}</h3>
          <p className="text-muted-foreground text-sm mt-1">{product.category}</p>
          <p className="font-bold text-xl mt-auto pt-2">${product.price.toFixed(2)}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}

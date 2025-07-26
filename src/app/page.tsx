import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <section className="py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight">
              Define tu Estilo, Redefine tu Mundo
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0">
              Descubre la última ola de moda urbana. Piezas únicas diseñadas para la comodidad y la autoexpresión.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/products">Explorar Colección</Link>
            </Button>
          </div>
          <div className="relative aspect-[4/5] max-w-lg mx-auto md:max-w-none w-full">
            <Image
              src="https://placehold.co/600x750.png"
              alt="Modelo de moda urbana"
              fill
              className="object-cover rounded-lg shadow-xl"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              data-ai-hint="streetwear fashion"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

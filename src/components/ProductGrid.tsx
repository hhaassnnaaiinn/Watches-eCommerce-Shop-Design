import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../App';
import { Button } from './ui/button';
import { products } from './data/products';

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
  onNavigateToProduct: (productId: number) => void;
}

export function ProductGrid({ onAddToCart, onNavigateToProduct }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Luxury', 'Sport', 'Classic'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-4">
          <div>
            <h2 className="text-3xl lg:text-4xl mb-2">Our Watches</h2>
            <p className="text-gray-600">Premium timepieces for every occasion</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onNavigateToProduct={onNavigateToProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

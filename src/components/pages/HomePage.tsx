import { Hero } from '../Hero';
import { ProductGrid } from '../ProductGrid';
import { FeaturedCollections } from '../FeaturedCollections';
import { Newsletter } from '../Newsletter';
import { Product } from '../../App';

interface HomePageProps {
  onNavigateToProduct: (productId: number) => void;
  onAddToCart: (product: Product) => void;
}

export function HomePage({ onNavigateToProduct, onAddToCart }: HomePageProps) {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <ProductGrid onAddToCart={onAddToCart} onNavigateToProduct={onNavigateToProduct} />
      <Newsletter />
    </>
  );
}

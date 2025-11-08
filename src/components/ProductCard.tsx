import { ShoppingCart, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onNavigateToProduct: (productId: number) => void;
}

export function ProductCard({ product, onAddToCart, onNavigateToProduct }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      <div 
        className="relative aspect-square overflow-hidden bg-gray-100 cursor-pointer"
        onClick={() => onNavigateToProduct(product.id)}
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
        >
          <Heart
            className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>
        <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-xs tracking-wide">
          {product.category}
        </div>
      </div>
      
      <div className="p-5">
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-1 tracking-wide">{product.brand}</p>
          <h3 
            className="text-lg mb-2 cursor-pointer hover:text-gray-600 transition-colors"
            onClick={() => onNavigateToProduct(product.id)}
          >
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        </div>
        
        <div className="flex items-center justify-between">
          <p className="text-2xl">${product.price}</p>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            size="sm"
            className="gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}

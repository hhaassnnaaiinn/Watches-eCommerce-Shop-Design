import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { ShoppingCart, Heart, Share2, Star, ChevronRight, Check, Truck, Shield, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import { Product } from '../../App';
import { ProductCard } from '../ProductCard';

interface ProductDetailPageProps {
  productId: number;
  onAddToCart: (product: Product) => void;
  onNavigateToProduct: (productId: number) => void;
}

export function ProductDetailPage({ productId, onAddToCart, onNavigateToProduct }: ProductDetailPageProps) {
  const product = products.find(p => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>('description');

  if (!product) {
    return <div className="container mx-auto px-4 py-20 text-center">Product not found</div>;
  }

  const images = product.images || [product.image];
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const reviews = [
    { name: "John Smith", rating: 5, date: "2 weeks ago", comment: "Absolutely stunning watch! The quality exceeded my expectations. Highly recommend." },
    { name: "Sarah Johnson", rating: 5, date: "1 month ago", comment: "Perfect blend of style and functionality. Very happy with my purchase." },
    { name: "Michael Chen", rating: 4, date: "1 month ago", comment: "Great watch, looks even better in person. Delivery was fast too." }
  ];

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-6 border-b border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <button onClick={() => onNavigateToProduct(0)} className="hover:text-black">Home</button>
          <ChevronRight className="w-4 h-4" />
          <span>{product.category}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-black">{product.name}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-2 tracking-wide">{product.brand}</p>
              <h1 className="text-4xl mb-3">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(124 reviews)</span>
              </div>
              <p className="text-4xl mb-6">${product.price}</p>
            </div>

            <div className="border-t border-b border-gray-200 py-6 space-y-4">
              <p className="text-gray-700">{product.description}</p>
              
              {product.features && (
                <div>
                  <h3 className="mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span>Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  size="lg" 
                  className="flex-1 gap-2"
                  onClick={() => {
                    for (let i = 0; i < quantity; i++) {
                      onAddToCart(product);
                    }
                  }}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => setIsLiked(!isLiked)}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button size="lg" variant="outline">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Benefits */}
            <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-start gap-3">
                <Truck className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="text-sm">Free Shipping</p>
                  <p className="text-xs text-gray-500">On orders over $500</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="text-sm">2 Year Warranty</p>
                  <p className="text-xs text-gray-500">International coverage</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-6 h-6 flex-shrink-0" />
                <div>
                  <p className="text-sm">30-Day Returns</p>
                  <p className="text-xs text-gray-500">No questions asked</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="border-b border-gray-200 mb-8">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-4 border-b-2 transition-colors ${
                  activeTab === 'description' ? 'border-black' : 'border-transparent text-gray-500'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('specifications')}
                className={`pb-4 border-b-2 transition-colors ${
                  activeTab === 'specifications' ? 'border-black' : 'border-transparent text-gray-500'
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-4 border-b-2 transition-colors ${
                  activeTab === 'reviews' ? 'border-black' : 'border-transparent text-gray-500'
                }`}
              >
                Reviews (124)
              </button>
            </div>
          </div>

          {activeTab === 'description' && (
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Crafted with meticulous attention to detail, this timepiece represents the perfect fusion of traditional 
                watchmaking expertise and contemporary design aesthetics. Each component is carefully selected and assembled 
                by skilled artisans to ensure exceptional quality and longevity.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Whether you're dressing for a formal occasion or adding a touch of sophistication to your everyday look, 
                this watch is the perfect companion. Its versatile design makes it suitable for any setting, from the boardroom 
                to casual weekend outings.
              </p>
            </div>
          )}

          {activeTab === 'specifications' && product.specifications && (
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-3 border-b border-gray-200">
                  <span className="text-gray-600">{key}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex items-start gap-6 pb-6 border-b border-gray-200">
                <div className="text-center">
                  <div className="text-5xl mb-2">4.8</div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">124 reviews</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map(stars => (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="text-sm w-8">{stars} ★</span>
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-yellow-400"
                          style={{ width: stars === 5 ? '85%' : stars === 4 ? '12%' : '3%' }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-12">
                        {stars === 5 ? '105' : stars === 4 ? '15' : '4'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {reviews.map((review, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p>{review.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}

              <Button variant="outline" className="w-full">Load More Reviews</Button>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl mb-8">Related Products</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(relatedProduct => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onAddToCart={onAddToCart}
                  onNavigateToProduct={onNavigateToProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

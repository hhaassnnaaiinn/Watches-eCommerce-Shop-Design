import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm tracking-wide">
              NEW COLLECTION 2025
            </div>
            <h1 className="text-4xl lg:text-6xl tracking-tight">
              Timeless Elegance
              <span className="block mt-2">On Your Wrist</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-md">
              Discover our curated collection of luxury timepieces crafted with precision and passion.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Shop Now
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                Explore Collections
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-700 to-gray-800 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=800&fit=crop"
                alt="Luxury Watch"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white text-black p-6 rounded-xl shadow-xl">
              <p className="text-sm text-gray-600">Starting from</p>
              <p className="text-3xl">$499</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

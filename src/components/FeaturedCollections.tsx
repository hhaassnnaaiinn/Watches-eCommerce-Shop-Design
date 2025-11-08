import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedCollections() {
  const collections = [
    {
      title: "Classic Collection",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=400&fit=crop",
      description: "Timeless designs"
    },
    {
      title: "Sport Series",
      image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&h=400&fit=crop",
      description: "Built for performance"
    },
    {
      title: "Luxury Line",
      image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&h=400&fit=crop",
      description: "Premium craftsmanship"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">Featured Collections</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collections, each telling its own story of precision and style.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl mb-1">{collection.title}</h3>
                  <p className="text-sm text-gray-200">{collection.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Award, Users, Leaf, Shield } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Quality Craftsmanship",
      description: "Each timepiece is crafted with precision and attention to detail by master watchmakers."
    },
    {
      icon: Users,
      title: "Customer First",
      description: "We prioritize customer satisfaction and provide exceptional service at every step."
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      description: "Committed to environmentally responsible sourcing and manufacturing processes."
    },
    {
      icon: Shield,
      title: "Authentic Guarantee",
      description: "100% authentic watches with comprehensive warranty and certification."
    }
  ];

  const team = [
    { name: "David Chen", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
    { name: "Sarah Williams", role: "Head of Design", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" },
    { name: "Michael Ross", role: "Master Watchmaker", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" },
    { name: "Emma Thompson", role: "Customer Relations", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl mb-6">Our Story</h1>
            <p className="text-xl text-gray-300">
              Crafting timeless elegance since 1985, bringing the finest timepieces to watch enthusiasts worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6">Our Mission</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                At Chronos, we believe that a watch is more than just a timekeeper—it's a statement of style, 
                a mark of precision, and a companion through life's most important moments.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Founded in 1985, we've dedicated ourselves to curating the finest collection of watches from 
                renowned manufacturers and emerging designers alike. Each piece in our collection is carefully 
                selected for its quality, craftsmanship, and timeless appeal.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our commitment extends beyond selling watches. We strive to educate our customers about horology, 
                provide exceptional after-sales service, and build lasting relationships with watch enthusiasts 
                around the globe.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1611843467160-25afb8df1074?w=800&h=600&fit=crop"
                  alt="Watchmaking"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl mb-3">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-2">40+</div>
              <p className="text-gray-400">Years of Excellence</p>
            </div>
            <div>
              <div className="text-5xl mb-2">50k+</div>
              <p className="text-gray-400">Happy Customers</p>
            </div>
            <div>
              <div className="text-5xl mb-2">200+</div>
              <p className="text-gray-400">Watch Brands</p>
            </div>
            <div>
              <div className="text-5xl mb-2">99%</div>
              <p className="text-gray-400">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Passionate experts dedicated to bringing you the finest timepieces
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="aspect-square rounded-full overflow-hidden mb-4 mx-auto max-w-xs">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Our Journey</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex gap-6">
              <div className="text-2xl w-24 flex-shrink-0">1985</div>
              <div>
                <h3 className="text-xl mb-2">The Beginning</h3>
                <p className="text-gray-600">
                  Chronos was founded with a vision to make luxury watches accessible to enthusiasts worldwide.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-2xl w-24 flex-shrink-0">1995</div>
              <div>
                <h3 className="text-xl mb-2">First Flagship Store</h3>
                <p className="text-gray-600">
                  Opened our first flagship store in New York City, becoming a landmark destination for watch collectors.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-2xl w-24 flex-shrink-0">2010</div>
              <div>
                <h3 className="text-xl mb-2">Digital Expansion</h3>
                <p className="text-gray-600">
                  Launched our online platform, bringing our curated collection to customers globally.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-2xl w-24 flex-shrink-0">2025</div>
              <div>
                <h3 className="text-xl mb-2">Innovation & Growth</h3>
                <p className="text-gray-600">
                  Continuing to innovate with sustainable practices and expanding our exclusive partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Utensils, Music, Camera, Flower, Truck, Sparkles } from 'lucide-react';
import ImageSlider from './ImageSlider';

const sliderImages = [
  'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1387037/pexels-photo-1387037.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800',
];

const partners = [
  { name: 'Premium Catering Co.', category: 'Catering', icon: Utensils },
  { name: 'Elite AV Solutions', category: 'Audio/Visual', icon: Music },
  { name: 'Lens Masters Photography', category: 'Photography', icon: Camera },
  { name: 'Floral Artistry', category: 'Florals', icon: Flower },
  { name: 'Luxury Rentals', category: 'Equipment', icon: Truck },
  { name: 'Decor Excellence', category: 'Decoration', icon: Sparkles },
];

export default function Partners() {
  return (
    <section id="partners" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-4">
            Our Trusted Partners
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We collaborate with the best vendors to deliver exceptional service
          </p>
        </div>

        {/* Image Slider Section */}
        <ImageSlider images={sliderImages} />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.name}
                className="group bg-gray-900 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center transform hover:-translate-y-2 cursor-pointer border border-red-900/30"
              >
                <div className="bg-red-600 p-4 rounded-full mb-4 group-hover:bg-black transition-colors">
                  <Icon className="text-white group-hover:text-red-500 transition-colors" size={32} />
                </div>
                <h3 className="font-semibold text-white mb-1 text-sm">{partner.name}</h3>
                <p className="text-xs text-red-500">{partner.category}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-red-500 mb-6">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
            <div className="text-2xl font-bold text-red-900">BRAND</div>
            <div className="text-2xl font-bold text-red-900">COMPANY</div>
            <div className="text-2xl font-bold text-red-900">PARTNER</div>
            <div className="text-2xl font-bold text-red-900">CLIENT</div>
            <div className="text-2xl font-bold text-red-900">VENDOR</div>
          </div>
        </div>
      </div>
    </section>
  );
}

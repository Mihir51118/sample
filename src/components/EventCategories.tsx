import { Calendar, Users, Building2, PartyPopper, Briefcase, Heart } from 'lucide-react';

const categories = [
  {
    name: 'Corporate Events',
    icon: Briefcase,
    types: ['Conferences', 'Seminars', 'Team Building'],
    startingPrice: '$5,000',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Weddings',
    icon: Heart,
    types: ['Ceremonies', 'Receptions', 'Destination Weddings'],
    startingPrice: '$10,000',
    image: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Social Events',
    icon: PartyPopper,
    types: ['Birthday Parties', 'Anniversaries', 'Celebrations'],
    startingPrice: '$2,500',
    image: 'https://images.pexels.com/photos/1387037/pexels-photo-1387037.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Conferences',
    icon: Users,
    types: ['Trade Shows', 'Exhibitions', 'Summits'],
    startingPrice: '$15,000',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Private Events',
    icon: Building2,
    types: ['Galas', 'Fundraisers', 'Award Ceremonies'],
    startingPrice: '$8,000',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Product Launches',
    icon: Calendar,
    types: ['Brand Activations', 'Press Events', 'Showcases'],
    startingPrice: '$12,000',
    image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function EventCategories() {
  return (
    <section id="categories" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-4">
            Explore by Event Categories
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we bring your vision to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                className="group bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border border-red-900/30"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-red-600 p-2 rounded-lg">
                        <Icon className="text-white" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold text-white">{category.name}</h3>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {category.types.map((type) => (
                      <span
                        key={type}
                        className="text-sm bg-black text-red-500 px-3 py-1 rounded-full border border-red-500"
                      >
                        {type}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-400">Starting from</div>
                      <div className="text-2xl font-bold text-red-500">{category.startingPrice}</div>
                    </div>
                    <button className="text-red-500 font-semibold hover:text-white transition-colors">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

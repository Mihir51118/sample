import { MapPin, Users, Star } from 'lucide-react';

const venues = [
  {
    name: 'Grand Ballroom',
    location: 'Downtown District',
    capacity: 500,
    rating: 4.9,
    priceRange: '$$$',
    image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
    amenities: ['Full AV System', 'Catering Kitchen', 'Dance Floor'],
  },
  {
    name: 'Skyline Terrace',
    location: 'City Center',
    capacity: 200,
    rating: 4.8,
    priceRange: '$$$$',
    image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800',
    amenities: ['Rooftop Views', 'Outdoor Space', 'Bar Service'],
  },
  {
    name: 'Garden Estate',
    location: 'Suburban Area',
    capacity: 300,
    rating: 5.0,
    priceRange: '$$$',
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
    amenities: ['Gardens', 'Fountain', 'Parking'],
  },
  {
    name: 'Conference Center',
    location: 'Business District',
    capacity: 1000,
    rating: 4.7,
    priceRange: '$$$$',
    image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800',
    amenities: ['Multiple Rooms', 'Tech Support', 'Breakout Areas'],
  },
  {
    name: 'Beachfront Pavilion',
    location: 'Coastal Area',
    capacity: 250,
    rating: 4.9,
    priceRange: '$$$$',
    image: 'https://images.pexels.com/photos/169647/pexels-photo-169647.jpeg?auto=compress&cs=tinysrgb&w=800',
    amenities: ['Beach Access', 'Sunset Views', 'Outdoor Setup'],
  },
  {
    name: 'Historic Mansion',
    location: 'Heritage District',
    capacity: 150,
    rating: 5.0,
    priceRange: '$$$',
    image: 'https://images.pexels.com/photos/1024248/pexels-photo-1024248.jpeg?auto=compress&cs=tinysrgb&w=800',
    amenities: ['Period Architecture', 'Gardens', 'Valet Parking'],
  },
];

export default function Venues() {
  return (
    <section id="venues" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-4">
            Premium Venues
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Handpicked locations that set the stage for unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {venues.map((venue) => (
            <div
              key={venue.name}
              className="group bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-red-900/30"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 border border-red-500">
                  <Star className="text-red-500 fill-red-500" size={16} />
                  <span className="font-semibold text-white">{venue.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{venue.name}</h3>

                <div className="flex items-center gap-2 text-red-500 mb-1">
                  <MapPin size={16} />
                  <span className="text-sm">{venue.location}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-400 mb-4">
                  <Users size={16} />
                  <span className="text-sm">Up to {venue.capacity} guests</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {venue.amenities.slice(0, 3).map((amenity) => (
                    <span
                      key={amenity}
                      className="text-xs bg-black text-red-500 px-2 py-1 rounded border border-red-500"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-red-900/30">
                  <div className="text-2xl font-bold text-red-500">{venue.priceRange}</div>
                  <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-black transition-colors font-medium border border-red-600">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

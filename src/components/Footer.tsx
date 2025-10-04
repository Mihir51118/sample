import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-red-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-red-500 mb-2">EventPro</h3>
          <p className="text-lg text-red-900">EVENTS & EXPERIENCES</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="text-red-500 font-semibold mb-6 text-lg uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#categories" className="text-gray-300 hover:text-red-500 transition-colors">
                  All Events
                </a>
              </li>
              <li>
                <a href="#categories" className="text-gray-300 hover:text-red-500 transition-colors">
                  Explore Categories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-lg uppercase tracking-wider">
              Event Types
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-red-500 transition-colors">
                  Corporate Events
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Weddings
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Conferences
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Social Events
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Product Launches
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  All Categories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-red-500 font-semibold mb-6 text-lg uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-300 hover:text-red-500 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#team" className="text-gray-300 hover:text-red-500 transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-300 hover:text-red-500 transition-colors">
                  Blogs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-red-500 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-300 hover:text-red-500 transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-red-500 font-semibold mb-6 text-lg uppercase tracking-wider">
              Visit Us
            </h4>
            <div className="space-y-6">
              <div>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin size={18} className="text-blue-400 mt-1 flex-shrink-0" />
                  <h5 className="text-red-500 font-semibold">Downtown Office</h5>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed ml-6">
                  Office no: 1601-1604, The Prism Tower - Al Mustaqbal St - Business Bay - Dubai, United Arab Emirates
                </p>
              </div>

              <div>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin size={18} className="text-blue-400 mt-1 flex-shrink-0" />
                  <h5 className="text-red-500 font-semibold">City Center Office</h5>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed ml-6">
                  Address: Office no: 206, Al Zarouni Business Centre, Sheikh Zayed Rd - Dubai, United Arab Emirates
                </p>
              </div>
            </div>
          </div>
        </div>

  <div className="border-t border-red-900/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-sm">
              &copy; 2025 <span className="text-red-500">EventPro</span>. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-300 hover:text-red-500 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-red-500 transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

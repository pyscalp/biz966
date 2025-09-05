import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';

/**
 * Footer component with links and social media.
 */
function Footer() {
  return (
    <footer className="bg-text py-12 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="col-span-1">
            <Link to="/" className="text-primary text-2xl font-bold flex items-center mb-4">
              <Heart className="mr-2" />
              Mencari Cinta
            </Link>
            <p className="text-text-light text-sm">
              Menemukan koneksi sejati dalam diam. Privasi Anda adalah prioritas kami.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-text-light hover:text-primary transition-colors duration-200 text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-text-light text-sm">
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-primary" />
                info@mencaricintadalamdiam.com
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-primary" />
                +62 812 3456 7890
              </li>
              <li className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-primary" />
                Jl. Rahasia No. 123, Jakarta, Indonesia
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-text-light hover:text-primary transition-colors duration-200">
                <Globe className="w-6 h-6" /> {/* Placeholder for social icon, e.g., Facebook/Instagram */}
              </a>
              <a href="#" className="text-text-light hover:text-primary transition-colors duration-200">
                <Globe className="w-6 h-6" /> {/* Another placeholder */}
              </a>
              <a href="#" className="text-text-light hover:text-primary transition-colors duration-200">
                <Globe className="w-6 h-6" /> {/* Another placeholder */}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-text-light text-sm">
          &copy; {new Date().getFullYear()} Mencari Cinta Dalam Diam. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="backdrop-blur-glass bg-glass border-t border-glass-2 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-gold rounded-lg flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-dark" />
              </div>
              <span className="text-xl font-bold text-gold">Ai Solution</span>
            </div>
            <p className="text-white-glass mb-4">
              Automated Ai Solution solutions that connect talented professionals with their dream opportunities.
              Our AI-powered platform streamlines the Ai search process, delivering personalized matches directly to your inbox.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-white-glass">
                <Mail className="h-4 w-4 text-gold" />
                <span>contact@jobhuntpro.com</span>
              </div>
              <div className="flex items-center space-x-2 text-white-glass">
                <Phone className="h-4 w-4 text-gold" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-white-glass">
                <MapPin className="h-4 w-4 text-gold" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-white-glass hover:text-gold transition-colors">Solutions</Link></li>
              <li><Link to="/portfolio" className="text-white-glass hover:text-gold transition-colors">Portfolio</Link></li>
              <li><Link to="/contact" className="text-white-glass hover:text-gold transition-colors">Get Started</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/articles" className="text-white-glass hover:text-gold transition-colors">Articles</Link></li>
              <li><Link to="/events" className="text-white-glass hover:text-gold transition-colors">Events</Link></li>
              <li><Link to="/testimonials" className="text-white-glass hover:text-gold transition-colors">Testimonials</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-glass-2 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white-glass text-sm">
              © 2025 JobHuntPro. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="#" className="text-white-glass hover:text-gold transition-colors text-sm">Privacy Policy</Link>
              <Link to="#" className="text-white-glass hover:text-gold transition-colors text-sm">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
import React from 'react';
import { MapPin, Phone, Clock, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <h3 className="text-2xl font-bold">University Cafe</h3>
              <span className="text-sm bg-primary/20 px-2 py-1 rounded">EST. 1918</span>
            </div>
            <p className="text-background/80 mb-6 leading-relaxed">
              Four generations of the Verrecchia family serving authentic Italian hospitality 
              and traditional Glasgow favourites in the heart of the West End since 1918.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <img src="/volt-logo.png" alt="Volt Logo" className="w-4 h-4" />
              <a 
                href="https://voltai.tools" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors duration-200"
              >
                Made by Volt Growth Operations
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm text-background/80">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>87 Byres Road</p>
                  <p>Glasgow, G11 5HN</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>0141 339 5217</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>Open 8am - 10pm Daily</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Our Specialities</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Traditional Fish & Chips</li>
              <li>Homemade Italian Pasta</li>
              <li>Authentic Italian Coffee</li>
              <li>Fresh Ice Cream</li>
              <li>All Day Breakfast</li>
              <li>Kids Menu Available</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-background/60 mb-4 md:mb-0">
            © {new Date().getFullYear()} University Cafe. All rights reserved. 
            <span className="ml-2">Family owned and operated since 1918.</span>
          </p>
          <p className="text-sm text-background/60">
            A Glasgow Institution • Serving the Community for 100+ Years
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
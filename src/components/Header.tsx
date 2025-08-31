import React from 'react';
import { Button } from '@/components/ui/button';
import { Menu, Phone, MapPin } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-primary">University Cafe</h1>
          <span className="text-sm text-muted-foreground hidden sm:block">EST. 1918</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-foreground hover:text-primary transition-colors">
            Home
          </a>
          <a href="#menu" className="text-foreground hover:text-primary transition-colors">
            Menu
          </a>
          <a href="#about" className="text-foreground hover:text-primary transition-colors">
            About
          </a>
          <a href="#reviews" className="text-foreground hover:text-primary transition-colors">
            Reviews
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4 text-primary" />
              <span>0141 339 5217</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4 text-primary" />
              <span>87 Byres Road</span>
            </div>
          </div>
          <Button variant="outline" size="sm" className="md:hidden">
            <Menu className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
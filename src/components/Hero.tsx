
import React from 'react';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Clock } from 'lucide-react';
const cafeStorefront = '/lovable-uploads/2c3e171e-7087-4802-b38b-7c487de30403.png';

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-cafe-cream via-background to-muted">
      <div className="container mx-auto px-4 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full">
                <span className="text-primary font-semibold">EST. 1918</span>
                <div className="flex">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                  <div className="relative w-4 h-4">
                    <Star className="w-4 h-4 fill-white text-primary" />
                    <div className="absolute inset-0 overflow-hidden">
                      <Star className="w-4 h-4 fill-primary text-primary" style={{ clipPath: 'inset(0 50% 0 0)' }} />
                    </div>
                  </div>
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
                The University
                <span className="text-primary block">Cafe</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                A Glasgow institution since 1918. Four generations of the Verrecchia family serving 
                authentic Italian coffee, traditional fish & chips, and homemade ice cream to the heart of the West End.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-lg transition-all duration-300">
                <a href="#menu">View Menu</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/5 hover:text-primary">
                <a href="#about">Our Story</a>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">87 Byres Road</p>
                  <p className="text-sm text-muted-foreground">Glasgow, G11 5HN</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Open Daily</p>
                  <p className="text-sm text-muted-foreground">10:00 AM - 8:00 PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">4.5/5 Stars</p>
                  <p className="text-sm text-muted-foreground">800+ Reviews</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img
              src={cafeStorefront}
              alt="University Cafe storefront on Byres Road showing the iconic red awning and traditional signage"
              className="w-full rounded-2xl shadow-lg object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

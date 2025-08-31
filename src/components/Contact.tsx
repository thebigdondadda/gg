import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Clock, Navigation, Star, ExternalLink } from 'lucide-react';

const Contact = () => {
  const openingHours = [
    { day: 'Monday - Sunday', time: '10:00 AM - 8:00 PM' },
    { note: 'Open 7 days a week for your convenience' }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Visit Us
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Find Us on Byres Road
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Located in the heart of Glasgow's West End, we're easy to find and always ready to welcome you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-xl">Address</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <p className="font-semibold text-foreground">University Cafe</p>
              <p className="text-muted-foreground">87 Byres Road</p>
              <p className="text-muted-foreground">Glasgow, G11 5HN</p>
              <p className="text-muted-foreground">Scotland</p>
              <Button variant="outline" size="sm" className="mt-4" asChild>
                <a href="https://maps.google.com/maps?q=87+Byres+Road,+Glasgow,+G11+5HN" target="_blank" rel="noopener noreferrer">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="text-center">
              <Phone className="w-8 h-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-xl">Contact</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-2">
              <p className="text-muted-foreground">Call us directly:</p>
              <p className="text-2xl font-bold text-primary">0141 339 5217</p>
              <p className="text-muted-foreground">For reservations & takeaway orders</p>
              <Button variant="outline" size="sm" className="mt-4" asChild>
                <a href="tel:01413395217">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="text-center">
              <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-xl">Opening Hours</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-3">
              {openingHours.map((hours, index) => (
                <div key={index}>
                  {hours.day && (
                    <>
                      <p className="font-semibold text-foreground">{hours.day}</p>
                      <p className="text-primary font-bold text-lg">{hours.time}</p>
                    </>
                  )}
                  {hours.note && (
                    <p className="text-sm text-muted-foreground italic">{hours.note}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="bg-card border rounded-3xl p-8 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Easy to Find in the West End
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Public Transport</p>
                    <p>Close to Hillhead subway station and multiple bus routes along Byres Road</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Navigation className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Parking</p>
                    <p>Limited street parking available on Byres Road and surrounding streets</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Landmarks</p>
                    <p>Near University of Glasgow, Ashton Lane, and Hillhead Library</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-muted/50 rounded-xl">
                <h4 className="font-semibold text-foreground mb-3">Special Services</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Takeaway Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Family Friendly</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Traditional Atmosphere</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span>Cash & Card Accepted</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8">
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-bold text-foreground mb-2">Find Us Online</h4>
                  <p className="text-muted-foreground">Connect with us for updates and community news</p>
                </div>
                
                <div className="space-y-4">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <a href="https://maps.google.com/maps?q=87+Byres+Road,+Glasgow,+G11+5HN" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on Google Maps
                    </a>
                  </Button>
                  
                  <div className="text-center pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground mb-4">
                      Leave us a review and let others know about your experience!
                    </p>
                    <div className="flex justify-center">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                      <div className="relative w-5 h-5">
                        <Star className="w-5 h-5 fill-white text-primary" />
                        <div className="absolute inset-0 overflow-hidden">
                          <Star className="w-5 h-5 fill-primary text-primary" style={{ clipPath: 'inset(0 50% 0 0)' }} />
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">4.5/5 from 800+ reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
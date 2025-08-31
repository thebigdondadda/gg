import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Heart, Award, Clock } from 'lucide-react';
const m10CafeImage = '/m10-cafe.avif';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Our Story
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Four Generations of Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From humble beginnings in 1918 to becoming a Glasgow institution, 
            the Verrecchia family story is woven into the fabric of the West End.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-foreground">
                A Legacy Born from Passion
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                In 1918, Alfredo Verrecchia, a skilled ship's carpenter, opened University Cafe 
                with a vision to bring authentic Italian hospitality to Glasgow's West End. 
                He personally fitted out the cafe, creating the warm, welcoming atmosphere 
                that continues to charm visitors today.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                It remains a family business run by members of the Verrecchia family, now in its fourth generation. 
                The cafe continues to honour its roots while adapting to modern tastes, with each generation 
                dedicating their lives to serving the Glasgow community with the same passion and commitment 
                that Alfredo started with.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-border/50">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">100+ Years</h4>
                  <p className="text-sm text-muted-foreground">Serving Glasgow</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-6 text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-1">4 Generations</h4>
                  <p className="text-sm text-muted-foreground">Family Owned</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl transform -rotate-3"></div>
            <img
              src={m10CafeImage}
              alt="University Cafe M10 location showing the cafe exterior and traditional Glasgow architecture"
              className="relative z-10 w-full rounded-3xl shadow-2xl object-cover aspect-[4/3]"
            />
            <div className="absolute -top-6 -right-6 bg-background rounded-2xl p-6 shadow-xl border">
              <Award className="w-8 h-8 text-primary mb-2" />
              <p className="text-sm text-muted-foreground">Glasgow</p>
              <p className="font-bold text-foreground">Institution</p>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-3xl p-8 lg:p-12 shadow-xl">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                The Verrecchia Family Values
              </h3>
              <p className="text-muted-foreground">
                Our commitment to quality, family tradition, and community has never wavered. 
                Every dish is prepared with care, every customer treated like family.
              </p>
            </div>
            
            <div className="lg:col-span-2">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Heart className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Family Tradition</h4>
                  <p className="text-sm text-muted-foreground">
                    Recipes passed down through generations, made with love and care.
                  </p>
                </div>
                
                <div className="text-center">
                  <Award className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Quality First</h4>
                  <p className="text-sm text-muted-foreground">
                    Only the finest ingredients and traditional cooking methods.
                  </p>
                </div>
                
                <div className="text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Community Spirit</h4>
                  <p className="text-sm text-muted-foreground">
                    Proud to be part of Glasgow's West End for over a century.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-foreground mb-6">
              A Glasgow Institution
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From university students grabbing a quick bite between lectures to families celebrating 
              special occasions, University Cafe has been witness to countless memories. We've served 
              generations of Glaswegians, and many of our customers tell us their grandparents brought 
              them here as children, just as they now bring their own grandchildren.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="outline" className="px-6 py-3 text-lg">
                Established 1918
              </Badge>
              <Badge variant="outline" className="px-6 py-3 text-lg">
                Family Owned
              </Badge>
              <Badge variant="outline" className="px-6 py-3 text-lg">
                Italian Heritage
              </Badge>
              <Badge variant="outline" className="px-6 py-3 text-lg">
                Glasgow Pride
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
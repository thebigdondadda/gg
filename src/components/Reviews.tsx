import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Quote, ExternalLink } from 'lucide-react';

const reviews = [
  {
    name: 'Peter M',
    rating: 5,
    date: 'Oct 2024',
    text: 'Go experience Glasgow Cafe history. I am originally from Glasgow have lived in USA since 1959 when in visiting Glasgow make it a point to stop in to this fabulous caffe. Fish chile best ice cream best service best part of Glasgow history 👍',
    verified: true
  },
  {
    name: 'ScottishGirl',
    rating: 5,
    date: 'Feb 2024',
    text: 'Best example of Glaswegian cuisine. Does what I ate growing up and definitely Italian owned. I love it and the staff are superb. The atmosphere is brilliant and done well. Most authentic Scottish-Italian central belt cuisine.',
    verified: true
  },
  {
    name: 'Kirsty R',
    rating: 5,
    date: 'Feb 2025',
    text: 'I normally don\'t leave reviews but honestly this place deserves a mention, food was honestly outstanding and service was so quick, very responsible prices. When we went to pay they even let us try the home made ice cream wow no words! Absolutely amazing!',
    verified: true
  },
  {
    name: 'Aldogti',
    rating: 5,
    date: 'Sept 2024',
    text: 'Popped in with family who were visiting from Canada to show them some traditional Glasgow places and to me university cafe is the best. We had a breakfast to start our day and an ice cream before leaving and my cousin said the ice cream was the best he had ever tasted.',
    verified: true
  },
  {
    name: 'Ben H',
    rating: 5,
    date: 'Apr 2024',
    text: 'This is easily the best cafe I found in Glasgow in the 3 days I was there. The food and drink was very high quality, and when asked, the staff told me the history of the place. It really felt like being in a local, valued institution.',
    verified: true
  },
  {
    name: 'Roger B',
    rating: 5,
    date: 'Jun 2024',
    text: 'Old school Italian cafe. Anthony Bourdain, Jamie Oliver and many other celebrity chefs rave around this place. A wide variety of chippy staples and some Italian food & delicious ice cream. Well worth a visit to this historic spot.',
    verified: true
  },
  {
    name: 'Puck T',
    rating: 5,
    date: 'May 2024',
    text: 'What a nice place! Friendly staff and we had a really excellent milkshake and sorbet here! Nostalgic cafe to sit on a very small table, knees to each other in the atmosphere of last century…',
    verified: true
  },
  {
    name: 'Richard',
    rating: 5,
    date: 'Apr 2024',
    text: 'The best cafe in Glasgow for burgers and Italian ice cream. We had the famous burger and chips with Irn Bru and topped it off with soft homemade italian vanilla ice cream and nougat. It\'s always a lovely atmosphere in the Uni and the service is always good.',
    verified: true
  },
  {
    name: 'Matthew303',
    rating: 5,
    date: 'Sept 2023',
    text: 'The University Café is wonderful, friendly and historic Glaswegian institution. The menu and decor are unchanged in many years. It is an instant trip back in time to at least the 1950s. This is not fine dining, but good old fashioned traditional café food. May it continue forever and never change!',
    verified: true
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Customer Reviews
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="flex">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
              <div className="relative w-6 h-6">
                <Star className="w-6 h-6 fill-white text-primary" />
                <div className="absolute inset-0 overflow-hidden">
                  <Star className="w-6 h-6 fill-primary text-primary" style={{ clipPath: 'inset(0 50% 0 0)' }} />
                </div>
              </div>
            </div>
            <span className="text-2xl font-bold text-foreground">4.5</span>
            <span className="text-muted-foreground">(800+ reviews)</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Over a century of serving Glasgow, and the reviews speak for themselves. 
            From students to families, generations have made University Cafe their go-to spot.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <Card key={index} className="border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                  {review.verified && (
                    <Badge variant="secondary" className="text-xs">
                      Verified
                    </Badge>
                  )}
                </div>
                
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
                    />
                  ))}
                </div>
                
                <div className="relative">
                  <Quote className="w-5 h-5 text-primary/20 absolute -top-2 -left-1" />
                  <p className="text-muted-foreground leading-relaxed pl-4">
                    {review.text}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center bg-card border rounded-2xl p-8 shadow-lg max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center mb-4">
            <Star className="w-8 h-8 text-primary mr-3" />
            <h3 className="text-2xl font-bold text-foreground">Read More Reviews</h3>
          </div>
          <p className="text-muted-foreground mb-6">
            Discover what hundreds of customers are saying about University Cafe on TripAdvisor
          </p>
          <a 
            href="https://www.tripadvisor.co.uk/Restaurant_Review-g186534-d1010707-Reviews-University_Cafe-Glasgow_Scotland.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <span>View on TripAdvisor</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>


      </div>
    </section>
  );
};

export default Reviews;
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Fish, Sandwich, Clock, Utensils, Star } from 'lucide-react';
import cafeFoodSpread from '@/assets/cafe-food-spread.jpg';

const menuCategories = [
  {
    id: 'fish-tea',
    title: 'Fish Tea',
    icon: Fish,
    items: [
      { 
        name: 'Fish Tea', 
        price: '£14.50', 
        description: 'Choose from Haddock (breaded or battered) or Wholetail scampi. Served with home-made chips or salad, bread & butter, and choice of tea, coffee, or cold drink.' 
      }
    ]
  },
  {
    id: 'pasta',
    title: 'Home Made Pastas',
    icon: Utensils,
    items: [
      { name: 'Spaghetti Bolognese', price: '£9.50', description: 'Traditional meat sauce with fresh spaghetti' },
      { name: 'Macaroni Cheese (v)', price: '£9.50', description: 'Creamy homemade macaroni cheese' },
      { name: 'Lasagne', price: '£10.50', description: 'Homemade lasagne with garlic bread' },
      { name: 'Mac Cheese N\' Chips (v)', price: '£10.50', description: 'Macaroni cheese served with chips' },
      { name: 'Garlic Bread (5 pieces)', price: '£4.95', description: 'Toasted bread with garlic butter' }
    ]
  },
  {
    id: 'breakfast',
    title: 'All Day Breakfast',
    icon: Clock,
    items: [
      { 
        name: 'All Day Breakfast', 
        price: '£9.95', 
        description: 'Sausage, potato scone, bacon, egg, black pudding, hash brown, beans & toast' 
      }
    ]
  },
  {
    id: 'bourdain',
    title: 'Bourdain Special',
    icon: Star,
    items: [
      { 
        name: 'Bourdain Special', 
        price: '£17.95', 
        description: 'Battered fish, battered haggis, chips, melted cheese, side of curry sauce, and Barts Irn Bru. "Really one of life\'s great pleasures" - Anthony Bourdain' 
      },
      { 
        name: 'Bourdain Special (2 people sharing)', 
        price: '£25.00', 
        description: 'Battered fish, battered haggis, chips, melted cheese, side of curry sauce, and Barts Irn Bru for two people' 
      }
    ]
  },
  {
    id: 'favourites',
    title: 'Old Favourites',
    icon: Sandwich,
    items: [
      { name: 'Pie Beans \'N Chips', price: '£8.95', description: 'Traditional steak pie with beans and chips' },
      { name: 'Pie Peas \'N\' Chips', price: '£8.95', description: 'Traditional steak pie with peas and chips' },
      { name: 'Cheeseburger & Chips', price: '£9.50', description: 'Classic cheeseburger served with chips' },
      { name: 'Spicy Chicken Burger & Chips', price: '£9.50', description: 'Spicy chicken burger served with chips' },
      { name: 'Full Smoked Sausage & Chips', price: '£9.50', description: 'Full smoked sausage served with chips' },
      { name: 'Chippy Sausage Supper', price: '£9.50', description: 'Traditional chippy sausage with chips' },
      { name: 'Any 3 Breakfast Items with Chips', price: '£8.95', description: 'Choose any 3 breakfast items served with chips' },
      { name: '½ Chicken & Chips', price: '£10.50', description: 'Half chicken served with chips' }
    ]
  }
];

const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Our Menu
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Traditional Flavours, Authentic Recipes
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From our famous fish & chips to homemade Italian pasta, every dish is prepared 
            with the same love and attention that has made us a Glasgow institution for over 100 years.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-1">
            <img
              src={cafeFoodSpread}
              alt="Traditional University Cafe food including fish and chips, pasta dishes, ice cream, and coffee"
              className="w-full rounded-2xl shadow-xl object-cover aspect-[3/4] lg:sticky lg:top-24"
            />
          </div>
          
          <div className="lg:col-span-2 space-y-8">
            {menuCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card key={category.id} className="border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center space-x-3 text-2xl text-primary">
                      <IconComponent className="w-6 h-6" />
                      <span>{category.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-start border-b border-border/30 pb-3 last:border-0 last:pb-0">
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground text-lg">{item.name}</h4>
                            <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                          </div>
                          <span className="font-bold text-primary text-lg ml-4 flex-shrink-0">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="text-center bg-card border rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Kids Menu (12 Years and Under)
          </h3>
          <p className="text-muted-foreground mb-6">All kids meals include a quenchy cup drink and a scoop of ice cream for dessert</p>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-foreground">Spaghetti Bolognese</span>
                <span className="font-semibold text-primary">£6.95</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground">Macaroni Cheese (v)</span>
                <span className="font-semibold text-primary">£6.95</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground">Chicken Nuggets & Chips</span>
                <span className="font-semibold text-primary">£6.95</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-foreground">Link Sausage & Chips</span>
                <span className="font-semibold text-primary">£6.95</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground">3 Item Breakfast</span>
                <span className="font-semibold text-primary">£6.95</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
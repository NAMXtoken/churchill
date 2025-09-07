import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Music, Users, MapPin, Clock, Tv, Coffee } from "lucide-react";
import heroImage from "@/assets/hero-britpop.jpg";
import pubInterior from "@/assets/pub-interior.jpg";
import React from 'react';
import './Ticker.css'; // We'll create this CSS file

const Hero = () => {
  const events = [
    { date: '2025-08-25', sport: 'Soccer: Manchester vs Chelsea' },
    { date: '2025-08-26', sport: 'Basketball: Lakers vs Celtics' },
    { date: '2025-08-27', sport: 'Tennis: Federer vs Nadal' },
  ];



  // Create a string to display in ticker
  const tickerText = events.map(e => `${e.date}: ${e.sport}`).join('   ⚽   ');

  const Index = () => {
    return (
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="font-display text-6xl md:text-8xl font-bold text-primary-foreground mb-6 drop-shadow-lg">
              CHURCHILL'S
            </h1>
            <p className="font-display text-xl md:text-2xl text-primary-foreground/90 mb-2 tracking-wider">
              AUTHENTIC ENGLISH PUB
            </p>
            <p className="font-body text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Where Britpop meets British tradition. Experience the energy of the 90s music scene in our warm, classic pub atmosphere.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" className="font-display font-semibold">
                Visit Us Today
              </Button>
              <Button variant="outline-hero" size="lg" className="font-display font-semibold">
                View Menu
              </Button>
              <section className="hero">
                <h1>Upcoming Sport Broadcasts</h1>
                <div className="ticker-container">
                  <div className="ticker">
                    <span>{tickerText}</span>
                    <span>{tickerText}</span> {/* duplicate for seamless scroll */}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 px-4 bg-gradient-warm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
                The Britpop Experience
              </h2>
              <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
                Step into Churchill's and feel the pulse of British music culture. We're not just a pub –
                we're a celebration of the iconic Britpop era that defined a generation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 text-center shadow-warm bg-card/80 backdrop-blur-sm">
                <Music className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-3">
                  Live Britpop Music
                </h3>
                <p className="font-body text-muted-foreground">
                  From Oasis to Blur, Stone Roses to Pulp - immerse yourself in the sounds that shaped British culture.
                </p>
              </Card>

              <Card className="p-8 text-center shadow-warm bg-card/80 backdrop-blur-sm">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-3">
                  Social Atmosphere
                </h3>
                <p className="font-body text-muted-foreground">
                  Connect with fellow music lovers in our trendy yet traditional space. Perfect for meeting friends or making new ones.
                </p>
              </Card>

              <Card className="p-8 text-center shadow-warm bg-card/80 backdrop-blur-sm">
                <Coffee className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-3">
                  Authentic British Drinks
                </h3>
                <p className="font-body text-muted-foreground">
                  Enjoy perfectly poured pints, classic British spirits, and traditional pub favourites in true English style.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Atmosphere Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-8">
                  Classic Pub, Modern Vibe
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="w-3 h-3 bg-primary-foreground rounded-full"></span>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                        Warm Red Leather Sofas
                      </h3>
                      <p className="font-body text-muted-foreground">
                        Sink into our comfortable leather seating and feel the authentic pub atmosphere wrap around you.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="w-3 h-3 bg-primary-foreground rounded-full"></span>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                        Traditional Wooden Bar
                      </h3>
                      <p className="font-body text-muted-foreground">
                        Our handcrafted wooden bar and paneling create the perfect backdrop for your evening out.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Tv className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                        Football on the Big Screen
                      </h3>
                      <p className="font-body text-muted-foreground">
                        Catch all the matches on our large projection screen while enjoying the best of British hospitality.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <img
                  src={pubInterior}
                  alt="Churchill's pub interior with red leather sofas and wooden bar"
                  className="w-full rounded-2xl shadow-warm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Location & Hours */}
        <section className="py-20 px-4 bg-gradient-warm">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-12">
              Find Us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="p-8 shadow-warm bg-card/80 backdrop-blur-sm">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-2xl font-semibold text-card-foreground mb-4">
                  Location
                </h3>
                <p className="font-body text-muted-foreground mb-4">
                  Located in the heart of the trendy district, Churchill's features beautiful outdoor terraces where you can see and be seen.
                </p>
                <Button variant="outline" className="font-display font-medium">
                  Get Directions
                </Button>
              </Card>

              <Card className="p-8 shadow-warm bg-card/80 backdrop-blur-sm">
                <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display text-2xl font-semibold text-card-foreground mb-4">
                  Opening Hours
                </h3>
                <div className="font-body text-muted-foreground space-y-2 mb-4">
                  <p>Monday - Thursday: 4pm - 11pm</p>
                  <p>Friday - Saturday: 2pm - 1am</p>
                  <p>Sunday: 2pm - 10pm</p>
                </div>
                <Button variant="outline" className="font-display font-medium">
                  Make a Reservation
                </Button>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-secondary text-secondary-foreground py-12 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h3 className="font-display text-3xl font-bold mb-4">CHURCHILL'S</h3>
            <p className="font-body text-secondary-foreground/80 mb-6">
              Where Britpop Lives On
            </p>
            <div className="flex justify-center space-x-6 font-body">
              <a href="#" className="hover:text-gold transition-colors">About</a>
              <a href="#" className="hover:text-gold transition-colors">Menu</a>
              <a href="#" className="hover:text-gold transition-colors">Events</a>
              <a href="#" className="hover:text-gold transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    );
  };

  export default Index;
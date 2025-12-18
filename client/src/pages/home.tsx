import { Navbar } from "@/components/layout/navbar";
import { MENU_ITEMS, MenuItem } from "@/data/menu";
import { MenuCard } from "@/components/menu-card";
import { ArrowRight, Star, Truck, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import heroImg from "@assets/generated_images/neon_food_truck_at_night.png";
import { Button } from "@/components/ui/button";

export default function Home() {
  const featuredItems = MENU_ITEMS.filter((item) => item.popular).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Neon Food Truck"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <h1 className="mb-4 font-heading text-6xl font-bold tracking-tight text-white sm:text-8xl lg:text-9xl drop-shadow-[0_0_15px_rgba(234,88,12,0.5)]">
              NEON <span className="text-primary">BITES</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-gray-200 sm:text-2xl font-light">
              Late night eats. Street food beats. <br/> 
              <span className="text-primary font-bold">Open until 3AM.</span>
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/menu">
                <Button size="lg" className="h-14 px-8 text-xl font-heading tracking-wider bg-primary hover:bg-primary/90 text-primary-foreground border-2 border-primary shadow-[0_0_20px_rgba(234,88,12,0.4)] transition-all hover:scale-105">
                  ORDER NOW
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="font-heading text-4xl sm:text-5xl text-foreground">
              POPULAR <span className="text-primary">HITS</span>
            </h2>
            <p className="mt-2 text-muted-foreground">The crowd favorites you can't miss.</p>
          </div>
          <Link href="/menu">
            <Button variant="link" className="text-primary hover:text-primary/80 group">
              View Full Menu <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-secondary py-20 border-y border-white/5">
        <div className="container mx-auto px-4 text-center">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="p-6 border border-white/10 rounded-lg bg-card/50 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                        <Star className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-heading tracking-wide">Quality Ingredients</h3>
                    <p className="text-muted-foreground">Fresh, locally sourced ingredients prepared daily in our truck.</p>
                </div>
                <div className="p-6 border border-white/10 rounded-lg bg-card/50 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                        <Truck className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-heading tracking-wide">Fast Service</h3>
                    <p className="text-muted-foreground">Hot and fresh food served in minutes, perfect for your busy night.</p>
                </div>
                <div className="p-6 border border-white/10 rounded-lg bg-card/50 backdrop-blur-sm">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                        <ShoppingBag className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 font-heading tracking-wide">Easy Pickup</h3>
                    <p className="text-muted-foreground">Order online and skip the line. We'll text you when it's ready.</p>
                </div>
            </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-muted-foreground">
        <p>© 2024 Neon Bites Food Truck. All rights reserved.</p>
      </footer>
    </div>
  );
}

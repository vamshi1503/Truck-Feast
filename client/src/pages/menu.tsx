import { Navbar } from "@/components/layout/navbar";
import { MENU_ITEMS, MenuItem } from "@/data/menu";
import { MenuCard } from "@/components/menu-card";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Menu() {
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", "burgers", "tacos", "sides", "drinks"];

  const filteredItems = filter === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
            <h1 className="font-heading text-6xl font-bold text-foreground mb-4">OUR <span className="text-primary">MENU</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Flavor packed street food made fresh to order.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className={`capitalize font-heading tracking-wide text-lg h-10 px-6 ${
                filter === category 
                  ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                  : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-secondary border-white/10"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

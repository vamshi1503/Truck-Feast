import { MenuItem } from "@/data/menu";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Plus, Flame, Leaf, WheatOff } from "lucide-react";
import burgerImg from "@assets/generated_images/gourmet_burger_close_up.png";
import tacosImg from "@assets/generated_images/street_tacos_on_plate.png";
import friesImg from "@assets/generated_images/loaded_fries_with_toppings.png";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

// Simple mapping for demo purposes
const imageMap: Record<string, string> = {
  "burgers": burgerImg,
  "tacos": tacosImg,
  "sides": friesImg,
  "drinks": friesImg // Fallback for drinks
};

export function MenuCard({ item }: { item: MenuItem }) {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(item);
  };

  const getDietaryIcon = (type: string) => {
    switch(type) {
      case 'spicy': return <Flame className="h-3 w-3 text-red-500" />;
      case 'veg': return <Leaf className="h-3 w-3 text-green-500" />;
      case 'gf': return <WheatOff className="h-3 w-3 text-amber-500" />;
      default: return null;
    }
  };

  const getDietaryLabel = (type: string) => {
    switch(type) {
        case 'spicy': return "Spicy";
        case 'veg': return "Vegetarian";
        case 'gf': return "Gluten Free";
        default: return "";
    }
  }

  return (
    <Card className="group overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 flex flex-col h-full">
      <div className="relative aspect-video w-full overflow-hidden shrink-0">
        <img
          src={imageMap[item.category] || burgerImg}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-60" />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="inline-block rounded-full bg-black/60 px-2 py-1 text-xs font-bold text-white backdrop-blur-sm border border-white/10">
            ${item.price.toFixed(2)}
          </span>
        </div>
      </div>
      
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start gap-2">
            <h3 className="font-heading text-xl font-bold tracking-wide text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {item.name}
            </h3>
        </div>
        {item.dietary && (
            <div className="flex gap-1 mt-1">
                {item.dietary.map(d => (
                    <Tooltip key={d}>
                        <TooltipTrigger asChild>
                             <div className="p-1 rounded bg-secondary/50 border border-border">
                                {getDietaryIcon(d)}
                             </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{getDietaryLabel(d)}</p>
                        </TooltipContent>
                    </Tooltip>
                ))}
            </div>
        )}
      </CardHeader>
      
      <CardContent className="p-4 pt-0 flex-1">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {item.description}
        </p>
      </CardContent>

      <CardFooter className="p-4 pt-2 mt-auto">
        <Button 
            className="w-full bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground font-bold transition-all duration-300"
            onClick={handleAdd}
        >
          <Plus className="mr-2 h-4 w-4" /> ADD TO ORDER
        </Button>
      </CardFooter>
    </Card>
  );
}

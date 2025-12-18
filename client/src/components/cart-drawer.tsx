import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/cart-context";
import { useOrders } from "@/lib/order-context";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [customerName, setCustomerName] = useState("Hungry Customer");

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
    setIsOpen(false);
  };

  const confirmOrder = () => {
    const finalTotal = total * 1.08;
    // Create the order in global context
    const orderId = addOrder(customerName, items, finalTotal);
    
    setIsCheckoutOpen(false);
    clearCart();
    
    toast({
      title: "Order Placed! 🍔",
      description: `Your order #${orderId} is being prepared.`,
      duration: 5000,
    });

    // Redirect to tracking page
    setLocation(`/order/${orderId}`);
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="flex w-full flex-col bg-card border-l border-border sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="font-heading text-2xl tracking-wide text-primary">YOUR ORDER</SheetTitle>
          </SheetHeader>

          <ScrollArea className="flex-1 pr-4 -mr-4 my-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center space-y-4 text-center py-20 opacity-50">
                <span className="text-6xl">🌮</span>
                <p className="text-muted-foreground font-heading text-xl">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start justify-between space-x-4">
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-foreground">{item.name}</h4>
                      <p className="text-sm text-primary font-mono">${item.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 border-input hover:bg-muted"
                            onClick={() => updateQuantity(item.id, -1)}
                        >
                            <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-4 text-center font-mono text-sm">{item.quantity}</span>
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 border-input hover:bg-muted"
                            onClick={() => updateQuantity(item.id, 1)}
                        >
                            <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                            onClick={() => removeFromCart(item.id)}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          {items.length > 0 && (
            <div className="space-y-4 pt-4">
              <Separator className="bg-border" />
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="text-sm font-mono">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Tax (8%)</span>
                  <span className="text-sm font-mono">${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 mt-2">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-lg font-bold text-primary font-mono">${(total * 1.08).toFixed(2)}</span>
                </div>
              </div>
              <SheetFooter>
                <Button className="w-full h-12 text-lg font-heading tracking-wider bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleCheckout}>
                  CHECKOUT
                </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-primary">COMPLETE ORDER</DialogTitle>
            <DialogDescription>
              Enter your details to pick up your order.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input 
                id="name" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="col-span-3 bg-background border-input" 
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="card" className="text-right">
                Card
              </Label>
              <Input id="card" placeholder="**** **** **** 4242" className="col-span-3 bg-background border-input" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full bg-primary font-bold" onClick={confirmOrder}>PAY ${(total * 1.08).toFixed(2)}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

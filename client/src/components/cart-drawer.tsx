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
import { Minus, Plus, Trash2, CreditCard, Wallet, Banknote, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [customerName, setCustomerName] = useState("Hungry Customer");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const handleCheckout = () => {
    setIsCheckoutOpen(true);
    setIsOpen(false);
  };

  const confirmOrder = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const finalTotal = total * 1.08;
    const orderId = addOrder(customerName, items, finalTotal);
    
    setIsProcessing(false);
    setIsCheckoutOpen(false);
    clearCart();
    
    toast({
      title: "Payment Successful! 🎉",
      description: `Your order #${orderId} has been confirmed.`,
      duration: 5000,
    });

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
        <DialogContent className="sm:max-w-[500px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-primary">SECURE CHECKOUT</DialogTitle>
            <DialogDescription>
              Complete your payment to place your order.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-6 py-4">
            {/* Contact Info */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="bg-background border-input" 
              />
            </div>

            {/* Payment Tabs */}
            <Tabs defaultValue="card" className="w-full" onValueChange={setPaymentMethod}>
              <TabsList className="grid w-full grid-cols-3 bg-secondary">
                <TabsTrigger value="card" className="data-[state=active]:bg-card">Card</TabsTrigger>
                <TabsTrigger value="wallet" className="data-[state=active]:bg-card">Wallet</TabsTrigger>
                <TabsTrigger value="cash" className="data-[state=active]:bg-card">Cash</TabsTrigger>
              </TabsList>
              
              <TabsContent value="card" className="space-y-4 pt-4">
                 <div className="space-y-2">
                    <Label htmlFor="card-num">Card Number</Label>
                    <div className="relative">
                        <CreditCard className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                        <Input id="card-num" placeholder="0000 0000 0000 0000" className="pl-10 bg-background border-input" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry</Label>
                        <Input id="expiry" placeholder="MM/YY" className="bg-background border-input" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" className="bg-background border-input" />
                    </div>
                 </div>
              </TabsContent>

              <TabsContent value="wallet" className="space-y-4 pt-4">
                 <RadioGroup defaultValue="apple">
                    <div className="flex items-center space-x-2 border border-border rounded-lg p-4 cursor-pointer hover:bg-secondary/50">
                        <RadioGroupItem value="apple" id="apple" />
                        <Label htmlFor="apple" className="flex items-center gap-2 cursor-pointer font-bold">
                             <Wallet className="h-5 w-5" /> Apple Pay
                        </Label>
                    </div>
                    <div className="flex items-center space-x-2 border border-border rounded-lg p-4 cursor-pointer hover:bg-secondary/50">
                        <RadioGroupItem value="google" id="google" />
                        <Label htmlFor="google" className="flex items-center gap-2 cursor-pointer font-bold">
                             <Wallet className="h-5 w-5" /> Google Pay
                        </Label>
                    </div>
                 </RadioGroup>
              </TabsContent>

              <TabsContent value="cash" className="pt-4">
                  <div className="flex flex-col items-center justify-center p-6 border border-dashed border-border rounded-lg bg-secondary/20">
                      <Banknote className="h-12 w-12 text-green-500 mb-2" />
                      <p className="font-bold text-lg">Pay at Counter</p>
                      <p className="text-sm text-muted-foreground text-center">Please pay when you arrive to pick up your order.</p>
                  </div>
              </TabsContent>
            </Tabs>
          </div>

          <DialogFooter>
            <Button 
                type="submit" 
                className="w-full bg-primary font-bold h-12 text-lg" 
                onClick={confirmOrder}
                disabled={isProcessing}
            >
                {isProcessing ? (
                    <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...
                    </>
                ) : (
                    `PAY $${(total * 1.08).toFixed(2)}`
                )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

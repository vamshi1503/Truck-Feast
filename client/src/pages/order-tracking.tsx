import { useParams } from "wouter";
import { useOrders } from "@/lib/order-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Clock, ChefHat, Package, AlertCircle, Bell } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function OrderTracking() {
  const params = useParams();
  const orderId = params.id;
  const { getOrder } = useOrders();
  const [timeElapsed, setTimeElapsed] = useState(0);
  
  const order = orderId ? getOrder(orderId) : undefined;

  // Simulate time elapsed since order
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getEstimatedTime = () => {
    switch (order?.status) {
      case "pending": return "10-12 mins";
      case "preparing": return "5-7 mins";
      case "ready": return "Ready now!";
      case "completed": return "Order complete";
      default: return "Calculating...";
    }
  };

  const getTimeMessage = () => {
    const minutes = Math.floor(timeElapsed / 60);
    if (order?.status === "ready") return "Your order is ready for pickup! 🎉";
    if (order?.status === "preparing") return `Order is being prepared... ${minutes + 5}-${minutes + 7} mins remaining`;
    if (order?.status === "pending") return `Order confirmed! Preparing to cook... ${10 - minutes}-${12 - minutes} mins`;
    return "Thank you for your order!";
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Order Not Found</h1>
          <p className="text-muted-foreground">We couldn't find an order with ID #{orderId}</p>
        </div>
      </div>
    );
  }

  const steps = [
    { status: "pending", label: "Order Received", icon: Clock, description: "Confirmed and queued" },
    { status: "preparing", label: "Preparing", icon: ChefHat, description: "Cooking your food" },
    { status: "ready", label: "Ready for Pickup", icon: Package, description: "Come to the truck!" },
    { status: "completed", label: "Completed", icon: CheckCircle2, description: "Enjoy!" },
  ];

  const currentStepIndex = steps.findIndex(step => step.status === order.status);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Ready Alert */}
          {order.status === "ready" && (
            <Card className="border-2 border-green-500 bg-green-500/10 mb-6 animate-pulse">
              <CardContent className="pt-6 flex items-center gap-3">
                <Bell className="h-6 w-6 text-green-500 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-heading text-lg font-bold text-green-500">🎉 YOUR ORDER IS READY!</p>
                  <p className="text-sm text-green-400">Please come to the Neon Bites truck to pick it up</p>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl font-bold mb-2">ORDER #{order.id}</h1>
            <p className="text-lg text-muted-foreground mb-4">{order.customerName}</p>
            <Card className="border-border bg-secondary inline-block">
              <CardContent className="py-4 px-6 text-center">
                <p className="text-sm text-muted-foreground mb-1">Estimated Time</p>
                <p className="font-heading text-2xl font-bold text-primary">{getEstimatedTime()}</p>
              </CardContent>
            </Card>
          </div>

          {/* Status Message */}
          <Card className="border-border bg-card mb-8">
            <CardContent className="pt-6">
              <p className="text-center text-lg font-medium">{getTimeMessage()}</p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card mb-8">
            <CardHeader>
                <CardTitle>Live Status</CardTitle>
                <CardDescription>Real-time order progress</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="space-y-6">
                    {steps.map((step, index) => {
                        const isCompleted = index <= currentStepIndex;
                        const isActive = index === currentStepIndex;
                        const Icon = step.icon;

                        return (
                            <div key={step.status} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className={`
                                        flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500
                                        ${isCompleted ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-muted text-muted-foreground'}
                                        ${isActive ? 'ring-4 ring-primary/30 scale-110 animate-pulse' : ''}
                                    `}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={`w-0.5 h-12 mt-2 ${isCompleted ? 'bg-primary' : 'bg-border'}`}></div>
                                    )}
                                </div>
                                <div className="flex-1 pt-1">
                                    <h3 className={`font-bold text-lg ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                                        {step.label}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">{step.description}</p>
                                    {isActive && (
                                        <div className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                                            <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                                            In Progress
                                        </div>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardHeader>
                  <CardTitle>Order Details</CardTitle>
                  <CardDescription>Your items</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="space-y-3">
                      {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-start">
                              <div className="flex items-start gap-3 flex-1">
                                  <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0 mt-0.5">
                                      {item.quantity}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                      <p className="font-bold text-sm">{item.name}</p>
                                      <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} each</p>
                                  </div>
                              </div>
                              <span className="font-mono text-sm font-bold whitespace-nowrap ml-2">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                      ))}
                  </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                  <CardDescription>Pricing breakdown</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-mono">${(order.total / 1.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax (8%)</span>
                      <span className="font-mono">${(order.total - order.total / 1.08).toFixed(2)}</span>
                  </div>
                  <Separator className="bg-border my-3" />
                  <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary font-mono">${order.total.toFixed(2)}</span>
                  </div>
                  
                  {order.status === "ready" && (
                    <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold h-11">
                      📍 I'm here to pick up!
                    </Button>
                  )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

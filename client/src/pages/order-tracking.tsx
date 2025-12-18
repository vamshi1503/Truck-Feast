import { useParams } from "wouter";
import { useOrders } from "@/lib/order-context";
import { Navbar } from "@/components/layout/navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock, ChefHat, Package } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function OrderTracking() {
  const params = useParams();
  const orderId = params.id;
  const { getOrder } = useOrders();
  
  const order = orderId ? getOrder(orderId) : undefined;

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Order Not Found</h1>
          <p className="text-muted-foreground">We couldn't find an order with ID #{orderId}</p>
        </div>
      </div>
    );
  }

  const steps = [
    { status: "pending", label: "Order Received", icon: Clock, description: "We've got your order." },
    { status: "preparing", label: "Preparing", icon: ChefHat, description: "Chef is cooking your meal." },
    { status: "ready", label: "Ready for Pickup", icon: Package, description: "Come grab it at the truck!" },
    { status: "completed", label: "Completed", icon: CheckCircle2, description: "Enjoy your food!" },
  ];

  const currentStepIndex = steps.findIndex(step => step.status === order.status);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-heading text-4xl font-bold mb-2">TRACK ORDER</h1>
            <p className="text-xl text-primary font-mono">#{order.id}</p>
          </div>

          <Card className="border-border bg-card mb-8">
            <CardHeader>
                <CardTitle>Order Status</CardTitle>
                <CardDescription>Estimated time: 10-15 mins</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="relative">
                    {/* Progress Bar Line */}
                    <div className="absolute left-[23px] top-[24px] bottom-[24px] w-0.5 bg-border z-0 md:left-auto md:top-[23px] md:right-0 md:w-full md:h-0.5"></div>
                    
                    <div className="flex flex-col md:flex-row justify-between relative z-10 gap-8 md:gap-0">
                        {steps.map((step, index) => {
                            const isCompleted = index <= currentStepIndex;
                            const isActive = index === currentStepIndex;
                            const Icon = step.icon;

                            return (
                                <div key={step.status} className="flex flex-row md:flex-col items-center md:text-center gap-4 md:gap-2">
                                    <div className={`
                                        flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500
                                        ${isCompleted ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-muted text-muted-foreground'}
                                        ${isActive ? 'ring-4 ring-primary/20 scale-110' : ''}
                                    `}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex flex-col md:items-center">
                                        <h3 className={`font-bold ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>{step.label}</h3>
                                        <p className="text-xs text-muted-foreground hidden md:block max-w-[120px]">{step.description}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
                <CardTitle>Order Details</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded bg-secondary flex items-center justify-center text-xs font-bold">
                                    {item.quantity}x
                                </div>
                                <span>{item.name}</span>
                            </div>
                            <span className="font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <Separator className="bg-border my-4" />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-primary font-mono">${order.total.toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { useOrders, Order } from "@/lib/order-context";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Flame, ChefHat, Bell } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function ChefDashboard() {
  const { activeOrders, updateOrderStatus } = useOrders();
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user || user.role !== "chef") {
      setLocation("/login");
    }
  }, [user, setLocation]);

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "pending": return "bg-yellow-500/20 text-yellow-500 border-yellow-500/50";
      case "preparing": return "bg-orange-500/20 text-orange-500 border-orange-500/50";
      case "ready": return "bg-green-500/20 text-green-500 border-green-500/50";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-heading font-bold text-foreground">KITCHEN DISPLAY</h1>
            <p className="text-muted-foreground">Manage active orders</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg">
             <ChefHat className="text-primary h-5 w-5" />
             <span className="font-bold">Chef Mode Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activeOrders.length === 0 ? (
             <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-50">
                <Flame className="h-16 w-16 mb-4" />
                <h2 className="text-2xl font-bold">No active orders</h2>
                <p>Time to clean the grill!</p>
             </div>
          ) : (
            activeOrders.map((order) => (
                <Card key={order.id} className={`border-2 flex flex-col ${order.status === 'pending' ? 'animate-pulse-slow border-yellow-500/50' : 'border-border'}`}>
                <CardHeader className="bg-muted/30 pb-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-mono">#{order.id}</CardTitle>
                            <p className="text-sm text-muted-foreground">{order.customerName}</p>
                        </div>
                        <Badge className={`${getStatusColor(order.status)} uppercase`}>
                            {order.status}
                        </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(order.createdAt).toLocaleTimeString()}</span>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 py-4">
                    <ul className="space-y-3">
                        {order.items.map((item, idx) => (
                            <li key={idx} className="flex justify-between items-start border-b border-border/50 pb-2 last:border-0 last:pb-0">
                                <span className="font-bold text-lg mr-2">{item.quantity}x</span>
                                <span className="flex-1 text-sm leading-tight">{item.name}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter className="flex flex-col gap-2 pt-0 pb-4">
                    {order.status === "pending" && (
                        <Button 
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold"
                            onClick={() => updateOrderStatus(order.id, "preparing")}
                        >
                            <Flame className="mr-2 h-4 w-4" /> START COOKING
                        </Button>
                    )}
                    {order.status === "preparing" && (
                        <Button 
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold"
                            onClick={() => updateOrderStatus(order.id, "ready")}
                        >
                            <Bell className="mr-2 h-4 w-4" /> MARK READY
                        </Button>
                    )}
                    {order.status === "ready" && (
                        <Button 
                            variant="outline"
                            className="w-full border-green-500/50 text-green-500 hover:bg-green-500/10"
                            onClick={() => updateOrderStatus(order.id, "completed")}
                        >
                            <Check className="mr-2 h-4 w-4" /> COMPLETE
                        </Button>
                    )}
                </CardFooter>
                </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

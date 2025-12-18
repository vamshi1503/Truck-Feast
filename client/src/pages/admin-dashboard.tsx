import { useOrders } from "@/lib/order-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Navbar } from "@/components/layout/navbar";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { MENU_ITEMS } from "@/data/menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DollarSign, ShoppingBag, TrendingUp, Users, Edit, Trash } from "lucide-react";

export default function AdminDashboard() {
  const { orders, pastOrders } = useOrders();
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user || user.role !== "admin") {
      setLocation("/login");
    }
  }, [user, setLocation]);

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  
  // Simple mock stats for the graph/cards
  const stats = [
    { title: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, trend: "+12.5%" },
    { title: "Total Orders", value: totalOrders.toString(), icon: ShoppingBag, trend: "+5%" },
    { title: "Avg. Order Value", value: `$${avgOrderValue.toFixed(2)}`, icon: TrendingUp, trend: "+2.1%" },
    { title: "Active Customers", value: "142", icon: Users, trend: "+8%" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-heading font-bold text-foreground mb-8">ADMIN DASHBOARD</h1>
        
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-green-500 font-medium">{stat.trend}</span> from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Recent Orders */}
          <Card className="col-span-1 border-border bg-card">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest transactions from the truck.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.slice(0, 5).map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-mono font-medium">#{order.id}</TableCell>
                                <TableCell>{order.customerName}</TableCell>
                                <TableCell>
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize
                                        ${order.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 
                                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                                          'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'}`}>
                                        {order.status}
                                    </span>
                                </TableCell>
                                <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>

          {/* Menu Management (Visual Only) */}
          <Card className="col-span-1 border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                  <CardTitle>Menu Items</CardTitle>
                  <CardDescription>Manage your food truck menu.</CardDescription>
              </div>
              <Button size="sm" className="bg-primary text-primary-foreground">Add Item</Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {MENU_ITEMS.slice(0, 4).map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border border-border rounded-lg bg-background/50">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded bg-secondary flex items-center justify-center overflow-hidden">
                                   {/* Placeholder for menu img */}
                                   <div className="text-xs text-muted-foreground">{item.name.charAt(0)}</div>
                                </div>
                                <div>
                                    <p className="font-bold text-sm">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">${item.price}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary"><Edit className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive"><Trash className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider } from "@/lib/auth-context";
import { OrderProvider } from "@/lib/order-context";
import { CartDrawer } from "@/components/cart-drawer";
import { Navbar } from "@/components/layout/navbar";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Menu from "@/pages/menu";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import ChefDashboard from "@/pages/chef-dashboard";
import AdminDashboard from "@/pages/admin-dashboard";
import OrderTracking from "@/pages/order-tracking";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/menu" component={Menu} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/chef" component={ChefDashboard} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/order/:id" component={OrderTracking} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <OrderProvider>
          <CartProvider>
            <TooltipProvider>
              <Navbar />
              <Router />
              <CartDrawer />
              <Toaster />
            </TooltipProvider>
          </CartProvider>
        </OrderProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

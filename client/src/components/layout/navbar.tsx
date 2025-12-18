import { Link, useLocation } from "wouter";
import { ShoppingBag, Truck, Menu, X, LogOut, LogIn, ChefHat, ShieldCheck, Award } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const { setIsOpen, itemCount } = useCart();
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 text-2xl font-heading font-bold tracking-wider text-primary hover:text-primary/90 transition-colors cursor-pointer">
            <Truck className="h-8 w-8" />
            <span>NEON BITES</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label.toUpperCase()}
              </div>
            </Link>
          ))}
          
          {/* Role-based Links */}
          {user?.role === "chef" && (
            <Link href="/chef">
              <div className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer flex items-center gap-1 ${
                  location === "/chef" ? "text-primary" : "text-muted-foreground"
              }`}>
                <ChefHat className="h-4 w-4" />
                CHEF
              </div>
            </Link>
          )}
          {user?.role === "admin" && (
            <Link href="/admin">
              <div className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer flex items-center gap-1 ${
                  location === "/admin" ? "text-primary" : "text-muted-foreground"
              }`}>
                <ShieldCheck className="h-4 w-4" />
                ADMIN
              </div>
            </Link>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-foreground hover:bg-white/5"
            onClick={() => setIsOpen(true)}
          >
            <ShoppingBag className="h-6 w-6" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground animate-in zoom-in">
                {itemCount}
              </span>
            )}
          </Button>

          {/* User Profile / Auth */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-10 w-10 cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-primary/20">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                <div className="px-4 py-3 border-b border-border bg-secondary/50">
                  <p className="text-sm font-semibold text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground capitalize mb-2">{user.role}</p>
                  <div className="flex items-center gap-2 bg-primary/10 px-2 py-1 rounded-md">
                    <Award className="h-3 w-3 text-primary" />
                    <span className="text-xs font-bold text-primary">240 Points</span>
                  </div>
                </div>
                
                {user.role === "chef" && (
                    <DropdownMenuItem asChild>
                        <Link href="/chef">
                            <div className="cursor-pointer flex items-center gap-2 py-2">
                                <ChefHat className="h-4 w-4" />
                                Kitchen Display
                            </div>
                        </Link>
                    </DropdownMenuItem>
                )}
                
                {user.role === "admin" && (
                    <DropdownMenuItem asChild>
                        <Link href="/admin">
                            <div className="cursor-pointer flex items-center gap-2 py-2">
                                <ShieldCheck className="h-4 w-4" />
                                Admin Dashboard
                            </div>
                        </Link>
                    </DropdownMenuItem>
                )}
                
                {(user.role === "chef" || user.role === "admin") && <DropdownMenuSeparator className="bg-border" />}

                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:text-destructive cursor-pointer flex items-center gap-2 py-2"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" className="text-foreground hover:bg-white/5">
                  SIGN IN
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-background px-4 py-4 animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div
                  className={`text-lg font-heading font-bold cursor-pointer ${
                    location === link.href ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label.toUpperCase()}
                </div>
              </Link>
            ))}
            {!user && (
              <Link href="/login">
                <div
                  className="text-lg font-heading font-bold cursor-pointer text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  SIGN IN
                </div>
              </Link>
            )}
            {user && (
              <Button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="w-full justify-start text-destructive hover:text-destructive"
                variant="ghost"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

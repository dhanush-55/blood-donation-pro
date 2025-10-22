import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Heart, Menu, X, Home, Users, Search, Droplet, LayoutDashboard, UserPlus } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Find Donors", href: "/find-donors", icon: Search },
    { name: "Request Blood", href: "/request-blood", icon: Droplet },
    { name: "Register", href: "/register", icon: UserPlus },
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-primary animate-pulse" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              LifeFlow
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="flex items-center space-x-1 text-muted-foreground hover:text-primary transition-colors"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" onClick={() => navigate("/login")}>
              Sign In
            </Button>
            <Button variant="emergency" onClick={() => navigate("/request-blood")}>
              Emergency Request
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors py-2"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            ))}
            <div className="pt-3 space-y-2">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  navigate("/login");
                  setIsMenuOpen(false);
                }}
              >
                Sign In
              </Button>
              <Button 
                variant="emergency" 
                className="w-full"
                onClick={() => {
                  navigate("/request-blood");
                  setIsMenuOpen(false);
                }}
              >
                Emergency Request
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
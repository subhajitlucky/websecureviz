import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Shield, Menu, X, ChevronDown, Github } from 'lucide-react';
import { NAV_ITEMS } from '../../utils/constants';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

export const Navbar = () => {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prevPathname = useRef(pathname);

  // Handle scroll state with threshold
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled(scrolled);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (prevPathname.current !== pathname && isMenuOpen) {
      setIsMenuOpen(false);
    }
    prevPathname.current = pathname;
  }, [pathname, isMenuOpen]);

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-in-out",
      isScrolled ? "py-2" : "py-4"
    )}>
      <div className="container px-4">
        <nav className={cn(
          "relative flex items-center justify-between px-6 py-2.5 rounded-full transition-all duration-500",
          isScrolled 
            ? "bg-bg-elevated/70 backdrop-blur-xl border border-border/50 shadow-2xl" 
            : "bg-transparent border border-transparent"
        )}>
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group relative z-10"
            aria-label="WebSecureViz - Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-300">
              <Shield className="h-6 w-6 text-primary" />
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-bold text-xl tracking-tight text-text">
              WebSecure<span className="text-primary">Viz</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                {NAV_ITEMS.map((item) => (
                  <NavigationMenuItem key={item.path}>
                    <Link to={item.path}>
                      <NavigationMenuLink className={cn(
                        navigationMenuTriggerStyle(),
                        "bg-transparent hover:bg-primary/5 focus:bg-primary/5 h-10 px-4 py-2 font-bold",
                        pathname === item.path ? "text-primary" : "text-text-muted"
                      )}>
                        {item.label}
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
            
            <div className="ml-2 pl-4 border-l border-border/50 flex items-center gap-3">
              <ThemeToggle />
              <Button asChild variant="ghost" size="icon" className="rounded-full">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild size="sm" className="rounded-full px-5 font-bold shadow-lg shadow-primary/10">
                <Link to="/roadmap">Start Free</Link>
              </Button>
            </div>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-full"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-4 px-4 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="bg-bg-elevated/95 backdrop-blur-xl border border-border/50 rounded-3xl p-6 shadow-2xl">
              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl font-bold transition-all",
                      pathname === item.path 
                        ? "bg-primary text-primary-foreground" 
                        : "hover:bg-primary/10 text-text-muted hover:text-primary"
                    )}
                  >
                    {item.label}
                    <ChevronDown className="-rotate-90 h-4 w-4" />
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-border/50">
                   <Button asChild className="w-full h-14 rounded-2xl text-lg font-bold">
                    <Link to="/roadmap">Get Started</Link>
                   </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
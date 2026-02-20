import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X, Droplet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Services", id: "services" },
    { name: "Why Us", id: "why-us" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-slate-200 py-3"
          : "bg-white border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className="bg-primary p-2 rounded-lg text-white">
            <Droplet className="w-6 h-6 fill-current" />
          </div>
          <div>
            <span className="block text-xl font-display font-extrabold text-slate-900 leading-none">
              AquaPro
            </span>
            <span className="text-xs font-semibold text-primary tracking-wider uppercase">
              Plumbing & HVAC
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+15551234567"
            className="hidden sm:flex items-center gap-2 text-slate-800 font-bold hover:text-primary transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Phone className="w-4 h-4" />
            </div>
            <span>(555) 123-4567</span>
          </a>
          
          <Button 
            className="hidden lg:flex bg-accent hover:bg-accent/90 text-white font-bold shadow-lg shadow-accent/20"
            onClick={() => scrollToSection('contact')}
          >
            Get a Quote
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.id)}
                    className="text-lg font-semibold text-left"
                  >
                    {link.name}
                  </button>
                ))}
                <div className="h-px bg-slate-100 my-2" />
                <a href="tel:+15551234567" className="flex items-center gap-3 text-lg font-bold text-primary">
                  <Phone className="w-5 h-5" />
                  (555) 123-4567
                </a>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold">
                  Get a Free Quote
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

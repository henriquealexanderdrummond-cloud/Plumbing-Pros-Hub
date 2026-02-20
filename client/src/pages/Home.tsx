import { Navigation } from "@/components/Navigation";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Wrench, 
  Droplet, 
  Thermometer, 
  Construction, 
  Clock, 
  ShieldCheck, 
  BadgeCheck, 
  Phone,
  ArrowRight,
  Download,
  MapPin,
  Mail
} from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Emergency Repairs",
      description: "24/7 rapid response for burst pipes, severe leaks, and sewage backups. We're there when you need us most.",
      icon: Clock,
    },
    {
      title: "Drain Cleaning",
      description: "Professional hydro-jetting and snake services to clear stubborn clogs and restore proper flow to your pipes.",
      icon: Droplet,
    },
    {
      title: "Water Heaters",
      description: "Installation, repair, and maintenance for tankless and traditional water heaters. Never take a cold shower again.",
      icon: Thermometer,
    },
    {
      title: "Leak Detection",
      description: "Advanced electronic leak detection to find hidden leaks behind walls and under slabs before they cause damage.",
      icon: Wrench,
    },
    {
      title: "Bathroom Renovation",
      description: "Full-service plumbing for bathroom remodels. From fixture installation to complete repiping.",
      icon: Construction,
    },
    {
      title: "Water Filtration",
      description: "Whole-home water filtration systems for clean, safe, and great-tasting water from every tap.",
      icon: ShieldCheck,
    },
  ];

  const features = [
    { text: "Upfront Pricing", icon: BadgeCheck },
    { text: "Emergency Service", icon: Clock },
    { text: "18 Years Experience", icon: ShieldCheck },
    { text: "Licensed & Insured", icon: Wrench },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Unsplash image: Professional plumber working in modern bathroom */}
          <img 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" 
            alt="Professional Plumbing Service" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60 bg-gradient-to-r from-slate-900/80 to-slate-900/40" />
        </div>

        <div className="container relative z-10 px-4 pt-20">
          <div className="max-w-3xl mx-auto text-center md:text-left md:mx-0">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6"
            >
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
              </div>
              <span className="text-sm font-medium">5.0 · 31 Happy Customers</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight"
            >
              Reliable Plumbing in <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Metro City & Beyond
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-slate-200 mb-8 max-w-xl leading-relaxed"
            >
              From emergency repairs to luxury renovations, we bring 18 years of expertise to every job. Fast, clean, and always honest.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg font-bold bg-accent hover:bg-accent/90 text-white shadow-xl shadow-accent/20"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Schedule Service
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <a href="tel:+15551234567">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto h-14 px-8 text-lg font-bold bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white backdrop-blur-sm"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  (555) 123-4567
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - ICON GRID */}
      <section id="why-us" className="py-12 bg-white border-b border-slate-100">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 md:py-32 bg-slate-50">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Complete Plumbing Solutions</h3>
            <p className="text-slate-600 text-lg">
              We handle everything from minor leaks to major installations with the same level of care and precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <ServiceCard key={idx} {...service} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 bg-white">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2 relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                {/* Unsplash image: Plumber explaining work to customer */}
                <img 
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Our Team" 
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-dots-pattern opacity-20 z-0"></div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full z-0"></div>
            </div>

            <div className="w-full lg:w-1/2">
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">18 Years of Excellence in Local Plumbing</h3>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  Started in 2006 by Mike Anderson, AquaPro began with a single van and a commitment to honest work. Today, we're the most trusted plumbing team in Metro City.
                </p>
                <p>
                  We believe in treating your home like our own. That means wearing shoe covers, using drop cloths, and never leaving a mess behind. We're not just fixing pipes; we're building relationships.
                </p>
                <ul className="grid grid-cols-2 gap-4 mt-6">
                  <li className="flex items-center gap-2 text-slate-800 font-semibold">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    Family Owned
                  </li>
                  <li className="flex items-center gap-2 text-slate-800 font-semibold">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    Background Checked
                  </li>
                  <li className="flex items-center gap-2 text-slate-800 font-semibold">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    100% Guaranteed
                  </li>
                  <li className="flex items-center gap-2 text-slate-800 font-semibold">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    24/7 Support
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COUPONS SECTION */}
      <section className="py-20 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-blue-600 opacity-50 mix-blend-multiply pointer-events-none" />
        <div className="container px-4 mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Special Offers</h2>
            <p className="text-blue-100 text-lg">Save money on your next service call</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "$50 OFF", desc: "Any Repair Over $250", code: "REPAIR50" },
              { title: "FREE", desc: "Camera Inspection with Drain Clearing", code: "CAMFREE" },
              { title: "$200 OFF", desc: "New Water Heater Installation", code: "HEAT200" },
            ].map((coupon, idx) => (
              <div key={idx} className="bg-white text-slate-900 p-8 rounded-xl shadow-xl border-2 border-dashed border-slate-300 relative group cursor-pointer hover:-translate-y-1 transition-transform">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600" />
                <h3 className="text-4xl font-extrabold text-primary mb-2">{coupon.title}</h3>
                <p className="text-slate-600 font-medium mb-6">{coupon.desc}</p>
                <div className="flex items-center justify-between bg-slate-100 px-4 py-3 rounded-lg border border-slate-200">
                  <span className="font-mono font-bold text-slate-500">{coupon.code}</span>
                  <Download className="w-5 h-5 text-slate-400" />
                </div>
                <div className="absolute -left-3 top-1/2 w-6 h-6 bg-primary rounded-full transform -translate-y-1/2" />
                <div className="absolute -right-3 top-1/2 w-6 h-6 bg-primary rounded-full transform -translate-y-1/2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-20 bg-slate-50">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Testimonials</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900">What Your Neighbors Say</h3>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-slate-50 h-1/2" />
        <div className="container px-4 mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8 mt-10">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6">Get In Touch</h3>
                <p className="text-slate-600 text-lg mb-8">
                  Have a plumbing emergency or planning a renovation? We're here to help 24/7.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Phone</h4>
                    <p className="text-slate-600 mb-1">24/7 Emergency Service</p>
                    <a href="tel:+15551234567" className="text-xl font-bold text-primary hover:underline">(555) 123-4567</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Service Area</h4>
                    <p className="text-slate-600">Metro City, Westside, North Heights, Oak Valley, and surrounding neighborhoods.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Email</h4>
                    <a href="mailto:service@aquapro.com" className="text-slate-600 hover:text-primary transition-colors">service@aquapro.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-300 py-12 md:py-20 border-t border-slate-800">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6 text-white">
                <div className="bg-primary p-2 rounded-lg">
                  <Droplet className="w-5 h-5 fill-current" />
                </div>
                <span className="text-xl font-display font-extrabold">AquaPro</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Licensed, bonded, and insured plumbing professionals serving the Metro City area since 2006.
              </p>
              <div className="flex gap-4">
                {/* Social icons placeholder */}
                <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary transition-colors cursor-pointer flex items-center justify-center">
                  <span className="font-bold">fb</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-800 hover:bg-primary transition-colors cursor-pointer flex items-center justify-center">
                  <span className="font-bold">in</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">Emergency Plumbing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Drain Cleaning</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Water Heaters</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Leak Detection</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Sewer Repair</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Reviews</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Coupons</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Hours</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-white">7am - 7pm</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white">8am - 5pm</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white">Emergency Only</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between text-xs text-slate-500">
            <p>&copy; 2024 AquaPro Plumbing. All rights reserved.</p>
            <div className="flex gap-6 justify-center md:justify-end mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

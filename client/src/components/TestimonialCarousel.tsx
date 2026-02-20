import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Jenkins",
    location: "North Heights",
    text: "Absolutely fantastic service. They arrived within an hour of my emergency call and fixed the burst pipe efficiently. The pricing was transparent and fair.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    location: "Downtown",
    text: "The most professional plumbers I've ever worked with. They installed our new water heater and left the basement cleaner than they found it. Highly recommended!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    location: "Westside",
    text: "Honest, reliable, and skilled. I appreciated that they took the time to explain the issue with my drain system before starting the work. 5 stars!",
    rating: 5,
  },
  {
    name: "David Thompson",
    location: "Oak Valley",
    text: "Finally a plumbing company that shows up on time! The team was courteous and fixed our leaky faucet quickly. Will definitely use them again.",
    rating: 5,
  },
];

export function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", () => setSelectedIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex -ml-4 py-8">
        {testimonials.map((testimonial, idx) => (
          <div 
            key={idx} 
            className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0 pl-4"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 h-full flex flex-col relative">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 fill-current" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} 
                  />
                ))}
              </div>

              <p className="text-slate-600 mb-6 flex-grow italic">"{testimonial.text}"</p>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-50">
                <Avatar className="h-10 w-10 border border-slate-200">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{testimonial.name}</div>
                  <div className="text-xs text-slate-500">{testimonial.location}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === selectedIndex ? "bg-primary w-6" : "bg-slate-300"
            }`}
            onClick={() => emblaApi?.scrollTo(idx)}
          />
        ))}
      </div>
    </div>
  );
}

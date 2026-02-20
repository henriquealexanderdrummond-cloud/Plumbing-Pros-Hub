import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  delay?: number;
}

export function ServiceCard({ title, description, icon: Icon, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        <Icon className="w-7 h-7" />
      </div>
      
      <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3">
        {description}
      </p>
      
      <div className="flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all duration-300 cursor-pointer">
        Learn more <ArrowRight className="w-4 h-4 ml-1" />
      </div>

      <div className="absolute inset-0 border-2 border-primary/0 rounded-2xl group-hover:border-primary/5 transition-colors pointer-events-none" />
    </motion.div>
  );
}

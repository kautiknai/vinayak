"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Scissors, Sparkles, CircleUser, Leaf, ArrowRight } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const services: Service[] = [
  {
    id: "precision-haircutting",
    title: "Precision Haircutting",
    description:
      "Expert cuts tailored to your face shape, hair texture, and personal style preferences.",
    price: "From ₹300",
    icon: Scissors,
  },
  {
    id: "advanced-styling",
    title: "Advanced Styling",
    description:
      "Contemporary styling techniques for any occasion, from everyday looks to special events.",
    price: "From ₹500",
    icon: Sparkles,
  },
  {
    id: "beard-grooming",
    title: "Beard Grooming",
    description:
      "Professional beard shaping, trimming, and conditioning for a refined, polished look.",
    price: "From ₹200",
    icon: CircleUser,
  },
  {
    id: "scalp-hair-treatments",
    title: "Scalp & Hair Treatments",
    description:
      "Restorative treatments for healthier, stronger hair using premium salon-grade products.",
    price: "From ₹800",
    icon: Leaf,
  },
];

interface ServicesProps {
  onBookService: (serviceId: string) => void;
}

export default function Services({ onBookService }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-zinc-50">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 mb-4">
            What We Offer
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-zinc-900"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Our Services
          </h2>
          <p className="mt-4 text-zinc-500 max-w-md mx-auto">
            Every service is delivered with precision, care, and an unwavering
            commitment to excellence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="group bg-white rounded-2xl p-8 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => onBookService(service.id)}
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center mb-6 group-hover:bg-zinc-900 transition-colors duration-300">
                <service.icon className="w-5 h-5 text-zinc-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-zinc-900">
                  {service.price}
                </span>
                <span className="text-xs text-zinc-400 group-hover:text-zinc-900 transition-colors flex items-center gap-1">
                  Book
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Clock } from "lucide-react";

const stats = [
  { icon: Award, label: "Years of Excellence", value: "2+" },
  { icon: Users, label: "Happy Clients", value: "1000+" },
  { icon: Clock, label: "Hours of Craft", value: "5000+" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-400 mb-4">
              Our Story
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-zinc-900 leading-tight"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Where Style Meets
              <br />
              Precision
            </h2>
            <div className="mt-8 space-y-4 text-zinc-500 leading-relaxed">
              <p>
                Founded in March 2023 by Avinash S. Nai, Vinayak Hair Salon was
                born from a passion for exceptional grooming and a vision to
                redefine the salon experience.
              </p>
              <p>
                We combine modern styling techniques with a deeply personal,
                client-centric approach. Every visit is tailored to bring out
                your unique personality through precision cuts, advanced
                treatments, and meticulous attention to detail.
              </p>
              <p>
                At Vinayak, we believe great hair is not just about
                appearance&mdash;it&rsquo;s about confidence, self-expression,
                and walking out feeling like the best version of yourself.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <stat.icon className="w-5 h-5 text-zinc-400 mb-2" />
                  <p className="text-2xl font-bold text-zinc-900">
                    {stat.value}
                  </p>
                  <p className="text-xs text-zinc-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-zinc-100 to-zinc-200 flex items-center justify-center overflow-hidden">
              <div className="text-center px-8">
                <div className="w-20 h-20 rounded-full bg-zinc-300/50 mx-auto mb-4 flex items-center justify-center">
                  <Award className="w-8 h-8 text-zinc-400" />
                </div>
                <p className="text-zinc-400 text-sm">
                  Professional Portrait
                </p>
                <p className="text-zinc-300 text-xs mt-1">
                  Salon Interior Photo
                </p>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-xl bg-zinc-900 flex items-center justify-center">
              <div className="text-center">
                <p
                  className="text-white text-2xl font-bold"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  Est.
                </p>
                <p className="text-zinc-400 text-sm">March 2023</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

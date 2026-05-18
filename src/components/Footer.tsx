"use client";

import { Scissors, MapPin, Phone, Mail, Globe, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="w-5 h-5 text-zinc-400" />
              <span className="font-semibold text-lg tracking-tight">
                Vinayak
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Crafting signature looks with precision and personality since March
              2023.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-zinc-400">
                  Vinayak Hair Salon
                  <br />
                  Main Street, City Center
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                <span className="text-sm text-zinc-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                <span className="text-sm text-zinc-400">
                  hello@vinayaksalon.com
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Hours
            </h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span>9:00 AM – 7:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>9:00 AM – 8:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>10:00 AM – 5:00 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 mb-4">
              Follow Us
            </h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"
                aria-label="Social link"
              >
                <Globe className="w-4 h-4 text-zinc-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4 text-zinc-400" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Vinayak Hair Salon. All rights
            reserved.
          </p>
          <p className="text-xs text-zinc-500">
            Founded by Avinash S. Nai
          </p>
        </div>
      </div>
    </footer>
  );
}

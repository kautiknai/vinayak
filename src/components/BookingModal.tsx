"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Calendar, Clock } from "lucide-react";
import { services } from "./Services";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
}

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
];

function getNext7Days(): { date: string; label: string; dayName: string }[] {
  const days = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      date: d.toISOString().split("T")[0],
      label: d.getDate().toString(),
      dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
    });
  }
  return days;
}

function BookingForm({
  onClose,
  preSelectedService,
}: {
  onClose: () => void;
  preSelectedService?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(
    preSelectedService || ""
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const dates = getNext7Days();

  const validate = useCallback(() => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(phone.replace(/\s/g, "")))
      newErrors.phone = "Enter a valid 10-digit number";
    if (!selectedService) newErrors.service = "Please select a service";
    if (!selectedDate) newErrors.date = "Please select a date";
    if (!selectedTime) newErrors.time = "Please select a time";
    return newErrors;
  }, [name, phone, selectedService, selectedDate, selectedTime]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="relative bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl"
    >
      <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-8 pt-8 pb-4">
        <div>
          <h2
            className="text-2xl font-bold text-zinc-900"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {submitted ? "Booking Confirmed" : "Book an Appointment"}
          </h2>
          {!submitted && (
            <p className="text-sm text-zinc-400 mt-1">
              Choose your service and preferred time
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center hover:bg-zinc-200 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-zinc-500" />
        </button>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-8 pb-8 text-center py-12"
        >
          <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-white" />
          </div>
          <p className="text-zinc-600 leading-relaxed">
            Thank you, <span className="font-semibold">{name}</span>!
            <br />
            Your appointment for{" "}
            <span className="font-semibold">
              {services.find((s) => s.id === selectedService)?.title}
            </span>{" "}
            on{" "}
            <span className="font-semibold">
              {selectedDate} at {selectedTime}
            </span>{" "}
            has been booked.
          </p>
          <p className="text-sm text-zinc-400 mt-4">
            We&rsquo;ll send a confirmation to your phone shortly.
          </p>
          <button
            onClick={onClose}
            className="mt-8 bg-zinc-900 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            Done
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setErrors((prev) => ({ ...prev, name: "" }));
              }}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all"
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setErrors((prev) => ({ ...prev, phone: "" }));
              }}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-300 transition-all"
              placeholder="Enter your phone number"
            />
            {errors.phone && (
              <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              Select Service
            </label>
            <div className="grid grid-cols-2 gap-2">
              {services.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    setSelectedService(service.id);
                    setErrors((prev) => ({ ...prev, service: "" }));
                  }}
                  className={`px-4 py-3 rounded-xl border text-sm text-left transition-all cursor-pointer ${
                    selectedService === service.id
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                  }`}
                >
                  {service.title}
                </button>
              ))}
            </div>
            {errors.service && (
              <p className="text-xs text-red-500 mt-1">{errors.service}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-700 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Select Date
            </label>
            <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
              {dates.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => {
                    setSelectedDate(d.date);
                    setErrors((prev) => ({ ...prev, date: "" }));
                  }}
                  className={`flex-shrink-0 w-16 py-3 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedDate === d.date
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                  }`}
                >
                  <span className="block text-xs opacity-70">{d.dayName}</span>
                  <span className="block text-sm font-semibold mt-0.5">
                    {d.label}
                  </span>
                </button>
              ))}
            </div>
            {errors.date && (
              <p className="text-xs text-red-500 mt-1">{errors.date}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-700 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Select Time
            </label>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => {
                    setSelectedTime(time);
                    setErrors((prev) => ({ ...prev, time: "" }));
                  }}
                  className={`py-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    selectedTime === time
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
            {errors.time && (
              <p className="text-xs text-red-500 mt-1">{errors.time}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-zinc-900 text-white py-3.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            Confirm Booking
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default function BookingModal({
  isOpen,
  onClose,
  preSelectedService,
}: BookingModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <BookingForm
            onClose={onClose}
            preSelectedService={preSelectedService}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

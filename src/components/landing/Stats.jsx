"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  ExclamationTriangleIcon,
  CurrencyDollarIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();

  const stats = [
    {
      label: "Your internal recruiting team is drowning in open roles.",
      gradient: "from-primary-500 to-accent-500",
      icon: ExclamationTriangleIcon,
    },
    {
      label: "U.S. salaries and hiring costs are out of control.",
      gradient: "from-accent-500 to-electric-600",
      icon: CurrencyDollarIcon,
    },
    {
      label:
        "Every week without the right engineer = missed deadlines and lost revenue.",
      gradient: "from-electric-600 to-primary-500",
      icon: ClockIcon,
    },
  ];

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 mb-8"
          >
            <span className="flex items-center gap-2 text-md font-medium text-red-600 tracking-wide">
              <span className="text-sm">THE PROBLEM</span>
            </span>
          </motion.div>
          <motion.h2
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4"
          >
            The Pain You're Facing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            Meanwhile, your competitors are already scaling with LATAM talent.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="text-center bg-white p-6 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="mx-auto mb-4 bg-[radial-gradient(circle_at_1px_1px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:20px_20px] px-6 py-8 border border-gray-100 border-rounded-xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-red-50 p-4 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-8 h-8 text-red-600" />
                  </div>
                </div>
                <div className="text-md font-semibold text-neutral-900 mb-2 my-4">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

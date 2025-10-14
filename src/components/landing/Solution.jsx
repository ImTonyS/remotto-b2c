"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  GlobeAltIcon,
  BoltIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

export default function Solution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();

  const steps = [
    {
      icon: GlobeAltIcon,
      title: "Direct access to 50,000+ active LATAM tech profiles",
      description:
        "Tap into our extensive network of pre-screened developers, engineers, and tech specialists across Latin America.",
      color: "from-blue-500 to-purple-500",
    },
    {
      icon: BoltIcon,
      title: "Candidate shortlists delivered in 10 days or less",
      description:
        "Get qualified candidates fast with our streamlined vetting process and dedicated recruitment team.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: CurrencyDollarIcon,
      title: "Reduce hiring costs by up to 70%",
      description:
        "Save significantly on recruitment fees, salaries, and overhead while maintaining top talent quality.",
      color: "from-pink-500 to-red-500",
    },
    {
      icon: ClockIcon,
      title: "Talent fully aligned to your time zone",
      description:
        "Work seamlessly with developers who match your working hours and communication preferences.",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: ChartBarIcon,
      title: "Scale your team fast without increasing overhead",
      description:
        "Grow your development capacity quickly without the burden of additional HR, legal, or administrative costs.",
      color: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-8"
          >
            <span className="text-md font-medium text-blue-600 tracking-wide">
              THE SOLUTION
            </span>
          </motion.div>
          <motion.h2
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4"
          >
            Your On-Demand RPO for Tech Hiring
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            We act as your dedicated recruitment engine in LATAM — delivering
            pre-vetted, interview-ready candidates in record time.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto mb-8 text-center font-bold"
          >
            Here's what you get:
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                  {/* Content */}
                  <div className="w-full">
                    <div className="inline-flex items-center gap-4 mb-4 flex-col md:flex-row">
                      <div className="w-16 h-16 bg-blue-50 p-4 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>

                      <div className="flex flex-col  max-w-sm mx-auto lg:mx-0">
                        <h3 className="text-xl font-bold text-neutral-900 mb-3">
                          {step.title}
                        </h3>

                        <p className="text-neutral-600 max-w-sm mx-auto lg:mx-0 text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="https://calendly.com/remotto/free-talent-acquisition-audit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            📞 Schedule your FREE 15-min Demo Now
          </a>
          <p className="mt-4 text-sm text-neutral-500">
            No credit card required • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}

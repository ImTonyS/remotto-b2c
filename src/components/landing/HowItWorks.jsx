"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  DocumentTextIcon,
  UserGroupIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const steps = [
    {
      number: "01",
      title: "Submit Your Critical Role",
      description:
        "Tell us about your critical role through our simple form. We'll understand your needs and requirements.",
      icon: DocumentTextIcon,
      features: [
        "Role Requirements",
        "Skill Specifications",
        "Timeline Definition",
        "Budget Planning",
      ],
    },
    {
      number: "02",
      title: "Receive Top Candidates",
      description:
        "Get a curated shortlist of top LATAM candidates in under 10 days, pre-vetted and ready to interview.",
      icon: UserGroupIcon,
      features: [
        "Pre-vetted Talent",
        "Skills Assessment",
        "Cultural Fit",
        "Quick Turnaround",
      ],
    },
    {
      number: "03",
      title: "Choose, Hire & Start Building",
      description:
        "Select your ideal candidate, complete the hiring process, and start building your project immediately.",
      icon: RocketLaunchIcon,
      features: [
        "Easy Selection",
        "Streamlined Hiring",
        "Immediate Start",
        "Ongoing Support",
      ],
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-8"
          >
            <span className="flex items-center gap-2 text-md font-medium text-blue-600 tracking-wide">
              <span className="text-sm">HOW IT WORKS</span>
            </span>
          </motion.div>
          <motion.h2
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4"
          >
            Simple. Fast. Scalable.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-neutral-600 max-w-2xl mx-auto"
          >
            That's it. Our streamlined process gets you from role submission to
            hiring top LATAM talent in just three simple steps.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="relative bg-white p-8 pt-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                {/* Step number */}
                <div className="absolute -top-4 right-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  {step.description}
                </p>

                {/* Features list */}
                <div className="space-y-2">
                  {step.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      <span className="text-sm text-neutral-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Connection line (except for last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-200 to-transparent transform -translate-y-1/2"></div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="https://calendly.com/remotto/free-talent-acquisition-audit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Get Started Today
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

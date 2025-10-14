"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Logo from "@/public/logo-color.png";

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav className="sticky z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src={Logo}
                alt="Servicity"
                width={120}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Navigation links */}
            <Link
              href="/integrations"
              className="text-neutral-600 hover:text-neutral-900 font-medium text-sm transition-colors"
            >
              Integrations
            </Link>
            <Link
              href="/resources"
              className="text-neutral-600 hover:text-neutral-900 font-medium text-sm transition-colors"
            >
              Resources
            </Link>
            <Link
              href="/pricing"
              className="text-neutral-600 hover:text-neutral-900 font-medium text-sm transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/company"
              className="text-neutral-600 hover:text-neutral-900 font-medium text-sm transition-colors"
            >
              Company
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Login */}
            <Link
              href="/login"
              className="text-neutral-600 hover:text-neutral-900 font-medium text-sm transition-colors"
            >
              Log in
            </Link>

            {/* Request Demo Button */}
            <Link
              href="/demo"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Request Demo
            </Link>
          </div>
          {/* Mobile menu button */}
        </div>
      </div>
    </nav>
  );
}

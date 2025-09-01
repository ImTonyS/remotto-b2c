"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "./Navbar";
import Background from "@/public/background-gradient.png";
import Image from "next/image";

export default function Hero() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const inputRef = useRef(null);
  const { t } = useLanguage();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setFile(file);
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center overflow-hidden bg-gradient-to-b from-white to-neutral-50">
      {/* Animated gradient background */}
      <Image
        src={Background}
        alt="Background"
        fill
        className="absolute lg:left-0 lg:top-0 object-cover contain hidden lg:block"
      />

      <div className="absolute left-0 top-10 w-full h-auto z-30 pointer-events-auto">
        <Navbar />
      </div>

      <div className="flex-1 flex-col items-center justify-center md:items-start md:justify-start gap-8 z-20 max-w-7xl px-4 sm:px-6 lg:px-16 py-16 md:py-32 text-center md:text-left">
        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200 mb-4"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
          </span>
          <span className="text-sm text-primary-700 font-medium">
            +10,000 {t("hero.users")}
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl  font-bold text-neutral-900 mb-4 leading-tight max-w-3xl"
        >
          {t("hero.title1")}{" "}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-primary-500 via-accent-500 to-electric-600 bg-clip-text text-transparent">
              {t("hero.title2")}
            </span>
          </span>
          <br />
          {t("hero.title3")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl sm:text-2xl text-neutral-600  max-w-3xl px-4 md:px-0 italic"
        >
          {t("hero.subtitle")}
        </motion.p>
      </div>

      {/* Upload area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col items-center justify-end max-w-3xl px-4 md:px-24 w-full  h-full mb-10 md:mb-0"
      >
        <form onDragEnter={handleDrag} onSubmit={(e) => e.preventDefault()}>
          <div
            className={`relative group ${
              dragActive ? "scale-[1.02]" : ""
            } transition-all duration-200`}
          >
            {/* 3D Card background with gradient and shadows */}

            {/* Main card container */}
            <div className=" bg-white rounded-3xl md:shadow-2xl transform transition-all duration-300 hover:scale-105 hover:rotate-1 border border-gray-200 max-w-2xl mx-auto">
              {/* Inner dashed border */}
              <div className="m-8 border-2 border-dashed border-purple-300 rounded-2xl">
                <label
                  htmlFor="file-upload"
                  className={`relative flex flex-col items-center justify-center w-full px-16 h-64 cursor-pointer transition-all duration-200 rounded-2xl ${
                    dragActive ? "bg-purple-50" : "hover:bg-gray-50"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  {!file ? (
                    <>
                      <div className="flex flex-col items-center justify-center text-center">
                        {/* Upload icon with circular background */}
                        <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center mb-4 ">
                          <svg
                            className="w-8 h-8 text-purple-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            />
                          </svg>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900">
                          Drop your resume here
                        </h3>
                        <p className="text-gray-600">or click to browse</p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center">
                      {isAnalyzing ? (
                        <>
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mb-4"></div>
                          <p className="text-lg font-semibold text-gray-700">
                            {t("hero.uploadingText")}
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            Encontrando las mejores oportunidades
                          </p>
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-12 h-12 mb-4 text-green-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <p className="text-lg font-semibold text-gray-700">
                            {file.name}
                          </p>
                          <p className="text-sm text-green-600 mt-2">
                            CV cargado exitosamente
                          </p>
                          <button
                            onClick={() => setFile(null)}
                            className="mt-4 text-sm text-purple-600 hover:text-purple-700 font-medium"
                          >
                            Cambiar archivo
                          </button>
                        </>
                      )}
                    </div>
                  )}
                  <input
                    ref={inputRef}
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx"
                  />
                </label>
              </div>

              {/* Features list */}
              <div className="px-8 pb-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">
                    Instant AI-powered feedback
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">
                    Smart keyword optimization
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">
                    ATS compatibility check
                  </span>
                </div>
              </div>

              {/* Scan button */}
              <div className="px-8 pb-8">
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-4 px-6 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Scan My Resume Now
                </button>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full opacity-80"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full opacity-80"></div>
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
}

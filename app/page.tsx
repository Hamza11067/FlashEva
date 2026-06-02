"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, MoveRight } from "lucide-react";

export default function Homepage() {
  // State to simulate switching colorways
  const [activeColor, setActiveColor] = useState("volt");

  const shoes = {
    volt: {
      name: "NEO PULSE / VOLT",
      bg: "bg-lime-400",
      text: "text-lime-400",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop", // Placeholder Red/Volt Sneaker
    },
    cyber: {
      name: "NEO PULSE / CYBER",
      bg: "bg-cyan-400",
      text: "text-cyan-400",
      img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop", // Placeholder Black/Blue Sneaker
    },
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-x-hidden font-sans">
      {/* 1. NAVIGATION BAR */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto border-b border-zinc-900">
        <div className="text-2xl font-black tracking-tighter">KICKS.NEXT</div>
        <div className="hidden md:flex space-x-8 text-sm font-medium tracking-wide uppercase text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Shop</a>
          <a href="#" className="hover:text-white transition-colors">Drop Calendar</a>
          <a href="#" className="hover:text-white transition-colors">Innovation</a>
        </div>
        <button className="relative p-2 bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 bg-lime-400 text-black text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <main className="max-w-7xl mx-auto px-8 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
        {/* Background Ambient Glow */}
        <div className={`absolute top-1/4 right-1/4 w-96 h-96 rounded-full filter blur-[150px] opacity-20 transition-all duration-700 ${shoes[activeColor].bg}`} />

        {/* Left Column: Text Content */}
        <div className="z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-6"
          >
            Next-Gen Cushioning Tech
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-6"
          >
            STEP INTO THE <br />
            <span className={`transition-colors duration-500 ${shoes[activeColor].text}`}>FUTURE.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-lg max-w-md mb-8 leading-relaxed"
          >
            Engineered with generative design, the {shoes[activeColor].name} delivers maximum energy return with every single stride.
          </motion.p>

          {/* Colorway Switcher Buttons */}
          <div className="flex space-x-4 mb-8">
            <button 
              onClick={() => setActiveColor("volt")}
              className={`w-6 h-6 rounded-full bg-lime-400 border-2 ${activeColor === "volt" ? "border-white" : "border-transparent"}`}
            />
            <button 
              onClick={() => setActiveColor("cyber")}
              className={`w-6 h-6 rounded-full bg-cyan-400 border-2 ${activeColor === "cyber" ? "border-white" : "border-transparent"}`}
            />
          </div>

          {/* Action Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 bg-white text-black px-8 py-4 rounded-full font-bold uppercase text-sm tracking-wider hover:bg-zinc-200 transition-colors group"
          >
            <span>Pre-order Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Right Column: Dynamic Floating Image */}
        <div className="relative flex justify-center items-center">
          <motion.div
            key={activeColor}
            initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: -5 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-full max-w-[500px] aspect-square relative z-10 filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]"
          >
            {/* Soft Shadow under shoe */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4/5 h-6 bg-black/50 rounded-full blur-xl animate-pulse" />
            
            {/* Floating Shoe Image */}
            <motion.img 
              src={shoes[activeColor].img} 
              alt="Featured Sneaker"
              className="w-full h-full object-contain select-none"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </main>

      {/* 3. BENTO GRID PREVIEW (Quick Feature Intro) */}
      <section className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 bg-zinc-900/50 border border-zinc-900 rounded-3xl flex flex-col justify-between h-64 hover:border-zinc-800 transition-colors">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">01 / Composition</span>
          <div>
            <h3 className="text-xl font-bold mb-2">Nitrogen-Infused Sole</h3>
            <p className="text-sm text-zinc-400">Ultralight foam matrix providing unparalleled energy return.</p>
          </div>
        </div>
        <div className="p-8 bg-zinc-900/50 border border-zinc-900 rounded-3xl flex flex-col justify-between h-64 hover:border-zinc-800 transition-colors">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">02 / Sustainability</span>
          <div>
            <h3 className="text-xl font-bold mb-2">84% Recycled Ocean Plastic</h3>
            <p className="text-sm text-zinc-400">High-performance thread engineered directly from intercepted marine waste.</p>
          </div>
        </div>
        <div className="p-8 bg-zinc-950 border-2 border-dashed border-zinc-800 rounded-3xl flex flex-col justify-between h-64 group hover:border-zinc-700 transition-colors cursor-pointer">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">03 / Experience</span>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Explore Our Studio Lab</h3>
            <MoveRight className="w-6 h-6 text-zinc-500 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </section>
    </div>
  );
}
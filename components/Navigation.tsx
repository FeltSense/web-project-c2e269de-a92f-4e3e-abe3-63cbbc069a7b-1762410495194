'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950/95 border-b border-slate-800/50 backdrop-blur-xl">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16 md:h-20">
      {/* Logo/Brand */}
      <div className="flex-shrink-0 flex items-center gap-2 group cursor-pointer">
        <div className="relative w-8 h-8 md:w-10 md:h-10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#6B4CE6] to-[#0EA5E9] rounded-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#6B4CE6] to-[#0EA5E9] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm md:text-base">IS</span>
          </div>
        </div>
        <span className="hidden sm:inline text-lg md:text-xl font-bold bg-gradient-to-r from-[#6B4CE6] via-[#0EA5E9] to-[#EC4899] bg-clip-text text-transparent">
          Imaginary Space
        </span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1">
        <Link href="/" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group">
          Home
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-[#6B4CE6] to-[#0EA5E9] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </Link>
        
        <a href="#about" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group">
          About
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-[#6B4CE6] to-[#0EA5E9] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
        
        <a href="#services" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group">
          Services
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-[#6B4CE6] to-[#0EA5E9] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
      </div>

      {/* CTA Button + Mobile Menu Toggle */}
      <div className="flex items-center gap-3 md:gap-4">
        <button className="hidden sm:inline-flex px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#6B4CE6] to-[#0EA5E9] hover:from-[#7B5CF6] hover:to-[#06B6D4] rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#6B4CE6]/20">
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors duration-200" aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    {/* Mobile Navigation - Hidden by default, shown via template state */}
    <div className="hidden md:hidden pb-4 border-t border-slate-800/50 animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex flex-col gap-2 pt-4">
        <Link href="/" className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors duration-200">
          Home
        </Link>
        <a href="#about" className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors duration-200">
          About
        </a>
        <a href="#services" className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors duration-200">
          Services
        </a>
        <button className="mt-2 w-full px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#6B4CE6] to-[#0EA5E9] hover:from-[#7B5CF6] hover:to-[#06B6D4] rounded-lg transition-all duration-300">
          Get Started
        </button>
      </div>
    </div>
  </div>

  {/* Animated gradient line at bottom */}
  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#6B4CE6]/50 to-transparent"></div>
</nav>
  );
}
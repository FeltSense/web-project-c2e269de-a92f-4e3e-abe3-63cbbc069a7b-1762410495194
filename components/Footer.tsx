'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
  {/* Main Footer Content */}
  <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
      {/* Brand Section */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-[#6B4CE6] to-[#0EA5E9] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">IS</span>
          </div>
          <h3 className="text-white text-xl font-bold">Imaginary Space</h3>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Where innovation meets intelligence. Transforming ideas into intelligent solutions.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-[#0EA5E9] transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-[#0EA5E9] transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 002.856-3.51 10 10 0 01-2.856.17 10 10 0 00-7.737-4.247 10 10 0 00-10 10 10 10 0 00.019 2.291 10 10 0 00-7.737 3.749 10 10 0 002.856 3.51 10 10 0 01-2.856-.17 10 10 0 007.737 4.247 10 10 0 0010-10 10 10 0 00-.019-2.291 10 10 0 007.737-3.749z"/></svg>
          </a>
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-[#0EA5E9] transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path fill="white" d="M12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm5.5-3a1 1 0 110 2 1 1 0 010-2z"/></svg>
          </a>
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-[#0EA5E9] transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.81 0-9.728h3.554v1.375c.427-.659 1.191-1.595 2.897-1.595 2.117 0 3.704 1.385 3.704 4.362v5.586zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.71 0-.955.77-1.71 1.958-1.71 1.187 0 1.915.755 1.937 1.71 0 .952-.75 1.71-1.98 1.71zm1.581 11.597H3.635V9.579h3.283v10.873zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
          </a>
        </div>
      </div>

      {/* Company Links */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-4">Company</h4>
        <ul className="space-y-3">
          <li>
            <a href="/" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              About Us
            </a>
          </li>
          <li>
            <a href="#services" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Services
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Blog
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Careers
            </a>
          </li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-4">Services</h4>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              AI Solutions
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Software Development
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Consulting
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Support
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Documentation
            </a>
          </li>
        </ul>
      </div>

      {/* Contact & Legal */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-4">Get In Touch</h4>
        <div className="space-y-4">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Email</p>
            <a href="mailto:hello@imaginaryspace.com" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
              hello@imaginaryspace.com
            </a>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Phone</p>
            <a href="tel:+1234567890" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
              +1 (234) 567-890
            </a>
          </div>
          <div className="pt-2">
            <a href="#" className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6B4CE6] to-[#0EA5E9] text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-[#6B4CE6]/50 transition-all duration-300">
              Contact Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-gray-800 mt-12 pt-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="text-gray-500 text-sm">
          © 2025 Imaginary Space. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-300 text-sm">
            Privacy Policy
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-300 text-sm">
            Terms of Service
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-300 text-sm">
            Cookie Policy
          </a>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}
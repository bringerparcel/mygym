"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Amenities", href: "#amenities" },
  { label: "Classes", href: "#classes" },
  { label: "Personal Training", href: "#training" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 safe-area-inset">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-navy">
            MY<span className="text-accent">GYM</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-mid hover:text-navy transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-mid hover:text-navy transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/join"
              className="px-5 py-2.5 bg-accent text-white font-bold text-sm rounded-full hover:bg-accent-hover transition-colors"
            >
              Join Now
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-6 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium text-gray-mid hover:text-navy border-b border-gray-50"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3.5 text-base font-medium text-gray-mid hover:text-navy border-b border-gray-50"
              >
                {link.label}
              </a>
            )
          )}
          <Link
            href="/join"
            onClick={() => setOpen(false)}
            className="mt-4 block text-center px-5 py-3.5 bg-accent text-white font-bold text-base rounded-full"
          >
            Join Now
          </Link>
        </div>
      )}
    </nav>
  );
}

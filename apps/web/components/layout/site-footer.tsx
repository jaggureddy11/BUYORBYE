"use client";

import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-white dark:bg-slate-950 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        
        {/* Top Section */}
        <div className="flex flex-col items-center gap-4 text-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl font-bold">BUYORBYE</span>
          </div>

          {/* Tagline */}
          <p className="max-w-sm text-sm text-slate-600 dark:text-slate-300">
            Shop smarter. Explore honest reviews. Make confident decisions.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-6 mt-2">
            <Link href="https://instagram.com" target="_blank">
              <Instagram className="h-5 w-5 text-slate-700 hover:text-black dark:text-slate-300 dark:hover:text-white transition" />
            </Link>

            <Link href="https://twitter.com" target="_blank">
              <Twitter className="h-5 w-5 text-slate-700 hover:text-black dark:text-slate-300 dark:hover:text-white transition" />
            </Link>

            <Link href="https://facebook.com" target="_blank">
              <Facebook className="h-5 w-5 text-slate-700 hover:text-black dark:text-slate-300 dark:hover:text-white transition" />
            </Link>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-700 dark:text-slate-300 mt-4">
            <Link href="/" className="hover:text-black dark:hover:text-white transition">Home</Link>
            <Link href="/shop" className="hover:text-black dark:hover:text-white transition">Shop</Link>
            <Link href="/cart" className="hover:text-black dark:hover:text-white transition">Cart</Link>
            <Link href="/partners/amazon" className="hover:text-black dark:hover:text-white transition">Amazon</Link>
            <Link href="/partners/flipkart" className="hover:text-black dark:hover:text-white transition">Flipkart</Link>
            <Link href="/partners/myntra" className="hover:text-black dark:hover:text-white transition">Myntra</Link>
            <Link href="/partners/ajio" className="hover:text-black dark:hover:text-white transition">Ajio</Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6">
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} BUYORBYE — All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

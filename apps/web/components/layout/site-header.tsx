"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { SearchBar } from "../search/search-bar";
import { MobileMenu } from "../navigation/mobile-menu";

const headerVariants = {
  initial: { y: 0, opacity: 1 },
  scrolled: {
    y: 0,
    opacity: 1,
    backgroundColor: "rgba(255,255,255,0.98)",
    transition: { duration: 0.18, ease: "easeOut" },
  },
};

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 16);
  });

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setShowSearchBar((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "sticky top-0 z-50 border-b border-white/20 bg-black transition-colors",
          isScrolled && "shadow-md",
        )}
        variants={headerVariants}
        animate={isScrolled ? "scrolled" : "initial"}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/20 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-6">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded p-2 text-white transition hover:bg-white hover:text-black lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                  className={cn(
                      "px-4 py-2 text-sm font-medium uppercase tracking-wide transition",
                      isActive
                        ? "border-b-2 border-white text-white"
                        : "text-white/70 hover:text-white",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden flex-1 lg:flex lg:max-w-md">
              <SearchBar />
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded text-white transition hover:bg-white hover:text-black lg:hidden"
              onClick={() => setShowSearchBar((prev) => !prev)}
              aria-label="Toggle search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/wishlist"
              className="inline-flex h-10 w-10 items-center justify-center rounded text-white transition hover:bg-white hover:text-black"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
            </Link>
            <Link
              href="/cart"
              className="inline-flex h-10 w-10 items-center justify-center rounded text-white transition hover:bg-white hover:text-black"
              aria-label="Cart"
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>
            <Link
              href="/account"
              className="inline-flex h-10 w-10 items-center justify-center rounded text-white transition hover:bg-white hover:text-black"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {showSearchBar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          >
            <div className="absolute left-0 right-0 top-20 mx-4 rounded border border-black bg-white p-4 shadow-lg">
              <div className="flex items-center justify-between pb-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-black">
                  Search BUYORBYE
                </h2>
                <button
                  type="button"
                  onClick={() => setShowSearchBar(false)}
                  className="text-xs uppercase tracking-wide text-black/60 transition hover:text-black"
                >
                  Close
                </button>
              </div>
              <SearchBar compact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center"
      aria-label="BUYORBYE home"
    >
      <span className="font-display text-2xl font-semibold uppercase tracking-[0.4em] text-white">
        BUYORBYE
      </span>
    </Link>
  );      
}


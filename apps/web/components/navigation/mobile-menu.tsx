"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  Flame,
  X,
  Sparkles,
} from "lucide-react";
import { megaNavigation, utilityNav, loyaltyPromo } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";
import { SearchBar } from "../search/search-bar";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md lg:hidden"
        >
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="flex h-full w-full max-w-sm flex-col gap-6 overflow-y-auto bg-white p-6 dark:bg-slate-950"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-xl font-semibold uppercase tracking-[0.4em] text-slate-900 dark:text-white">
                  BuyOr
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.6em] text-accent">
                  BYE
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="rounded-full border border-slate-200 p-2 text-slate-700 transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-3xl bg-slate-900 p-5 text-white">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent">
                <Sparkles className="h-3 w-3" />
                Insider Access
              </div>
              <p className="mt-3 font-display text-lg font-semibold">
                {loyaltyPromo.title}
              </p>
              <p className="mt-2 text-sm text-slate-200">
                {loyaltyPromo.description}
              </p>
              <Link
                href={loyaltyPromo.href}
                onClick={onClose}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-accent hover:text-slate-900"
              >
                {loyaltyPromo.ctaLabel}
                <Flame className="h-4 w-4 text-accent" />
              </Link>
            </div>

            <SearchBar compact />

            <nav aria-label="Mobile primary navigation" className="space-y-4">
              {megaNavigation.map((item) => {
                const isExpanded = expanded === item.id;
                return (
                  <div key={item.id} className="rounded-2xl border border-slate-200">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold uppercase tracking-[0.3em] text-slate-700 transition hover:text-primary"
                      onClick={() =>
                        setExpanded((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isExpanded}
                      aria-controls={`mobile-${item.id}`}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isExpanded && "rotate-180",
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          id={`mobile-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden border-t border-slate-200"
                        >
                          <div className="space-y-6 px-4 py-4">
                            {item.columns.map((column) => (
                              <div key={column.heading} className="space-y-2">
                                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                  {column.heading}
                                </p>
                                <ul className="space-y-1">
                                  {column.links.map((link) => (
                                    <li key={link.href}>
                                      <Link
                                        href={link.href}
                                        className="group flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-900 hover:text-white"
                                        onClick={onClose}
                                      >
                                        <span>{link.label}</span>
                                        <ChevronRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            {item.featured && (
                              <div className="space-y-3">
                                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                  Spotlight
                                </p>
                                <div className="grid gap-3">
                                  {item.featured.map((feature) => (
                                    <Link
                                      key={feature.href}
                                      href={feature.href}
                                      className="rounded-2xl bg-slate-900/90 p-4 text-white"
                                      onClick={onClose}
                                    >
                                      {feature.eyebrow && (
                                        <span className="text-[10px] uppercase tracking-[0.3em] text-accent">
                                          {feature.eyebrow}
                                        </span>
                                      )}
                                      <p className="mt-2 text-sm font-semibold leading-snug">
                                        {feature.label}
                                      </p>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Tools
              </p>
              <ul className="mt-3 space-y-2">
                {utilityNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-primary hover:text-primary"
                    >
                      {link.label}
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


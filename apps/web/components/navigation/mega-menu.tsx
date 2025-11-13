"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NavigationMegaItem } from "@/lib/types/navigation";

type MegaMenuProps = {
  activeItem: NavigationMegaItem | null;
  isOpen: boolean;
};

const containerVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeIn" } },
};

export function MegaMenu({ activeItem, isOpen }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          className="absolute inset-x-0 top-full z-40 mt-4"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={containerVariants}
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95">
            <div className="grid grid-cols-12 gap-10 px-10 py-8">
              <div className="col-span-8 grid grid-cols-3 gap-8">
                {activeItem.columns.map((column) => (
                  <div key={column.heading} className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="h-1 w-6 rounded-full bg-accent" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                        {column.heading}
                      </p>
                    </div>
                    <ul className="space-y-2">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className="group inline-flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100/80 hover:text-primary focus:bg-slate-100 focus:outline-none dark:text-slate-100 dark:hover:bg-slate-800/80"
                          >
                            <span>{link.label}</span>
                            {link.badge && (
                              <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white dark:bg-white dark:text-slate-900">
                                {link.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {activeItem.featured && activeItem.featured.length > 0 && (
                <div className="col-span-4 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Spotlight
                  </p>
                  <div className="grid gap-4">
                    {activeItem.featured.map((feature) => (
                      <Link
                        key={feature.href}
                        href={feature.href}
                        className="group relative overflow-hidden rounded-3xl bg-slate-900/90"
                      >
                        <div className="relative h-40">
                          <Image
                            src={feature.image.src}
                            alt={feature.image.alt}
                            fill
                            sizes="(min-width: 1024px) 320px, 50vw"
                            className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-slate-900/10" />
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-end gap-2 p-4 text-white">
                          {feature.eyebrow && (
                            <span className="text-xs uppercase tracking-[0.2em] text-accent">
                              {feature.eyebrow}
                            </span>
                          )}
                          <p className="text-sm font-semibold leading-snug">
                            {feature.label}
                          </p>
                          <span className="flex items-center gap-2 text-xs">
                            Explore
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


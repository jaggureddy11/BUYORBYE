"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { megaNavigation } from "@/config/navigation";
import type { NavigationMegaItem } from "@/lib/types/navigation";
import { cn } from "@/lib/utils/cn";
import { MegaMenu } from "./mega-menu";
import { useMediaQuery } from "@/hooks/use-media-query";

export function MainNav() {
  const [activeItem, setActiveItem] = useState<NavigationMegaItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setActiveItem(null);
  }, []);

  const handleActivate = useCallback((item: NavigationMegaItem) => {
    setActiveItem(item);
    setIsOpen(true);
  }, []);

  const handleBlur = useCallback(
    (event: React.FocusEvent<HTMLAnchorElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        closeMenu();
      }
    },
    [closeMenu],
  );

  const navItems = useMemo(() => megaNavigation, []);

  return (
    <div
      className="relative hidden w-full lg:block"
      onMouseLeave={() => {
        if (isDesktop) closeMenu();
      }}
    >
      <nav
        aria-label="Primary"
        className="flex items-center justify-center gap-8 text-sm font-semibold uppercase tracking-[0.25em]"
      >
        {navItems.map((item) => (
          <div
            key={item.id}
            className="relative"
            onMouseEnter={() => {
              if (isDesktop) handleActivate(item);
            }}
          >
            <Link
              href={item.href ?? "#"}
              className={cn(
                "group inline-flex items-center gap-1 whitespace-nowrap py-3 text-slate-800 transition hover:text-primary focus:text-primary focus:outline-none dark:text-slate-100",
                activeItem?.id === item.id && "text-primary",
              )}
              onFocus={() => handleActivate(item)}
              onBlur={handleBlur}
              aria-expanded={isOpen && activeItem?.id === item.id}
              aria-controls={`mega-${item.id}`}
            >
              <span>{item.label}</span>
              <ChevronDown
                className={cn(
                  "h-3 w-3 transition-transform duration-200",
                  isOpen && activeItem?.id === item.id && "rotate-180",
                )}
              />
            </Link>
          </div>
        ))}
      </nav>

      <div id="mega-menu-region" className="relative">
        <MegaMenu activeItem={activeItem} isOpen={isOpen} />
      </div>
    </div>
  );
}


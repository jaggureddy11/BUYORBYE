"use client";

import { useEffect, useRef } from "react";
import { Header } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

type ShellProps = {
  children: React.ReactNode;
};

export function Shell({ children }: ShellProps) {
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#main-content" && mainRef.current) {
      mainRef.current.focus();
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1"
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}


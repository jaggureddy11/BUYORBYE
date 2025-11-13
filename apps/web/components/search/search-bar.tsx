"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Loader2,
  Search,
  X,
} from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import type { SearchSuggestion } from "@/lib/types/search";
import { cn } from "@/lib/utils/cn";

const suggestionContainer = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.18 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

type SearchBarProps = {
  compact?: boolean;
};

export function SearchBar({ compact = false }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const debouncedQuery = useDebounce(query, 250);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const isOpen =
    isFocused && (isLoading || (suggestions && suggestions.length > 0));

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.trim().length === 0) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const timeout = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(debouncedQuery)}&limit=7`,
          {
            signal: controller.signal,
            next: { revalidate: 30 },
          },
        );
        if (!response.ok) {
          throw new Error("Failed to fetch suggestions");
        }
        const data = (await response.json()) as {
          suggestions: SearchSuggestion[];
        };
        setSuggestions(data.suggestions);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          console.error("Search suggestions error", error);
        }
      } finally {
        setIsLoading(false);
        abortRef.current = null;
      }
    }, 120);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [debouncedQuery]);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
        setActiveIndex(-1);
      }
    };

    window.addEventListener("mousedown", handler);
    return () => {
      window.removeEventListener("mousedown", handler);
    };
  }, []);

  useEffect(() => {
    if (!isFocused) {
      setActiveIndex(-1);
    }
  }, [isFocused]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestions.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1,
      );
    }
    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      const suggestion = suggestions[activeIndex];
      if (suggestion) {
        window.location.href = suggestion.href;
      }
    }
    if (event.key === "Escape") {
      setIsFocused(false);
      (event.target as HTMLInputElement).blur();
    }
  };

  const highlightedSuggestions = useMemo(() => {
    if (!debouncedQuery) return suggestions;
    return suggestions.map((suggestion) => ({
      ...suggestion,
      segments: highlightMatch(suggestion.title, debouncedQuery),
    }));
  }, [suggestions, debouncedQuery]);

  const showClear = query.length > 0;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full max-w-2xl",
        compact && "max-w-lg transition-[max-width] duration-300 ease-out",
      )}
    >
      <label
        className={cn(
          "group flex w-full items-center gap-2 rounded border border-black bg-white px-4 py-2 text-sm transition focus-within:border-black focus-within:ring-2 focus-within:ring-black",
          compact && "py-1.5",
        )}
      >
        <Search className="h-4 w-4 text-black" />
        <input
          ref={inputRef}
          type="search"
          placeholder="Search products..."
          className={cn(
            "w-full bg-transparent text-sm text-black placeholder:text-black/50 focus:outline-none",
            compact && "text-xs",
          )}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          role="combobox"
        />
        <div className="flex items-center gap-2">
          {isLoading && (
            <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
          )}
          {showClear && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded p-1 text-black/50 transition hover:text-black focus:outline-none"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </label>

      <AnimatePresence>
        {isFocused && (isLoading || highlightedSuggestions.length > 0) && (
          <motion.div
            {...suggestionContainer}
            className="absolute left-0 right-0 top-[calc(100%+12px)] z-50 overflow-hidden rounded border border-black bg-white shadow-lg"
            role="listbox"
            aria-label="Search suggestions"
          >
            <div className="grid gap-1 p-2">
              {isLoading
                ? Array.from({ length: 5 }).map((_, index) => (
                    <SuggestionSkeleton key={`skeleton-${index}`} />
                  ))
                : highlightedSuggestions.map((suggestion, index) => (
                    <SuggestionItem
                      key={suggestion.id}
                      suggestion={suggestion}
                      isActive={index === activeIndex}
                      onHover={() => setActiveIndex(index)}
                    />
                  ))}
            </div>
            {!isLoading && highlightedSuggestions.length > 0 && (
              <div className="border-t border-black px-4 py-3 text-xs text-black/60">
                <p>
                  {`Showing results for `}
                  <span className="font-semibold text-black">
                    {debouncedQuery}
                  </span>
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SuggestionItem({
  suggestion,
  isActive,
  onHover,
}: {
  suggestion: SearchSuggestion & {
    segments?: Array<{ text: string; match?: boolean }>;
  };
  isActive: boolean;
  onHover: () => void;
}) {
  return (
    <Link
      href={suggestion.href}
      className={cn(
        "group flex items-center gap-3 rounded px-3 py-2 text-sm transition hover:bg-black hover:text-white focus:bg-black focus:text-white focus:outline-none",
        isActive && "bg-black text-white",
      )}
      role="option"
      aria-selected={isActive}
      onMouseEnter={onHover}
      onFocus={onHover}
    >
      {suggestion.thumbnail ? (
        <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-slate-100">
          <Image
            src={suggestion.thumbnail}
            alt={suggestion.title}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded border border-black/20">
          <Search className="h-4 w-4 text-black/40" />
        </div>
      )}
      <div className="flex flex-1 items-center justify-between gap-3">
        <div>
          <p className="font-medium text-black group-hover:text-white">
            {suggestion.segments
              ? suggestion.segments.map((segment, segmentIndex) => (
                  <span
                    key={`${suggestion.id}-segment-${segmentIndex}`}
                    className={cn(
                      segment.match &&
                        "bg-black text-white rounded px-1 py-0.5",
                    )}
                  >
                    {segment.text}
                  </span>
                ))
              : suggestion.title}
          </p>
          <div className="flex items-center gap-2 text-xs text-black/60 group-hover:text-white/80">
            {suggestion.category && (
              <span className="rounded border border-black/20 px-2 py-0.5 text-[10px] uppercase tracking-wide">
                {suggestion.category}
              </span>
            )}
            {suggestion.price && <span>{suggestion.price}</span>}
            {suggestion.badge && (
              <span className="rounded border border-black/20 bg-black px-2 py-0.5 text-[10px] uppercase tracking-wide text-white">
                {suggestion.badge}
              </span>
            )}
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 text-black/40 transition group-hover:text-white" />
      </div>
    </Link>
  );
}

function SuggestionSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-3 rounded px-3 py-2">
      <div className="h-12 w-12 rounded border border-black/20 bg-black/5" />
      <div className="flex flex-1 flex-col gap-2">
        <div className="h-3 w-3/5 rounded bg-black/10" />
        <div className="h-3 w-1/3 rounded bg-black/10" />
      </div>
    </div>
  );
}

function highlightMatch(input: string, query: string) {
  const regex = new RegExp(`(${escapeRegExp(query)})`, "ig");
  const segments: Array<{ text: string; match?: boolean }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: input.slice(lastIndex, match.index) });
    }
    segments.push({ text: match[1], match: true });
    lastIndex = match.index + match[1].length;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex) });
  }

  return segments.length ? segments : [{ text: input }];
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


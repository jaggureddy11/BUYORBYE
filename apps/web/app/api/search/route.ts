import { NextResponse } from "next/server";
import { getSearchClient } from "@/lib/search/client";
import { MOCK_SUGGESTIONS } from "@/lib/search/mock-data";
import type { SearchResponse } from "@/lib/types/search";

const DEFAULT_LIMIT = 8;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();
  const limitParam = Number(searchParams.get("limit"));
  const limit = Number.isFinite(limitParam) ? limitParam : DEFAULT_LIMIT;

  if (!query) {
    return NextResponse.json<SearchResponse>(
      { suggestions: [] },
      {
        headers: { "Cache-Control": "public, max-age=60" },
      },
    );
  }

  const client = getSearchClient();

  if (client) {
    try {
      const index = client.index("products");
      const results = await index.search(query, {
        limit,
        attributesToHighlight: ["title", "brand"],
      });

      const suggestions = results.hits
        .map((hit) => {
          if (!("id" in hit) || !("title" in hit)) {
            return null;
          }

          return {
            id: String(hit.id),
            title: hit.title as string,
            href: `/products/${hit.slug ?? hit.id}`,
            thumbnail: (hit.thumbnail as string | undefined) ?? undefined,
            price: hit.priceFormatted ?? hit.price,
            badge: hit.badge as SearchResponse["suggestions"][number]["badge"],
            category: hit.category as string | undefined,
          };
        })
        .filter(Boolean);

      return NextResponse.json<SearchResponse>(
        { suggestions: suggestions as SearchResponse["suggestions"] },
        {
          headers: { "Cache-Control": "public, max-age=30" },
        },
      );
    } catch (error) {
      console.error("Search API error", error);
    }
  }

  const fallbackSuggestions = MOCK_SUGGESTIONS.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, limit);

  return NextResponse.json<SearchResponse>(
    { suggestions: fallbackSuggestions },
    {
      headers: { "Cache-Control": "public, max-age=30" },
    },
  );
}


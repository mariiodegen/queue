import React, { useState } from "react";
import ShopCard from "../components/ShopCard";
import { Search, X } from "../components/icons";
import { EmptyState, Input } from "../components/ui";
import { EmptyTicketIllustration } from "../components/graphics";
import { PageError, PageLoader } from "../components/PageStates";
import { SHOP_CATEGORIES } from "../lib/constants";
import { filterShops } from "../lib/shops";
import { useGetShopsQuery } from "../store/api";

const Explore: React.FC = () => {
  const { data: shops = [], isLoading, error, refetch } = useGetShopsQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...SHOP_CATEGORIES];

  if (isLoading) return <PageLoader label="Finding services…" />;

  if (error)
    return (
      <PageError
        title="Couldn't load shops"
        message={error instanceof Error ? error.message : null}
        onRetry={() => void refetch()}
      />
    );

  const filteredShops = filterShops(shops, searchQuery, activeCategory);

  return (
    <div className="container-page py-16 md:py-24">
      <div className="mb-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-bold mb-3">
          Directory
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink mb-10">
          Find a service
        </h1>

        <div className="relative mb-6 max-w-xl">
          <label htmlFor="shop-search" className="sr-only">
            Search shops
          </label>
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <Input
            id="shop-search"
            type="text"
            placeholder="Search for barbers, clinics, etc..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="flex gap-2 overflow-x-auto pb-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap border font-mono text-[11px] uppercase tracking-[0.14em] font-bold transition-all ${
                activeCategory === category
                  ? "bg-ink text-canvas border-ink"
                  : "bg-card text-ink-muted border-line hover:border-ink hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted font-bold">
        <span>
          Showing {filteredShops.length} of {shops.length}{" "}
          {shops.length === 1 ? "shop" : "shops"}
        </span>
        {(searchQuery || activeCategory !== "All") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
            className="flex items-center gap-1.5 text-accent hover:underline transition-colors"
          >
            Clear filters <X size={13} />
          </button>
        )}
      </div>

      {filteredShops.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredShops.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<EmptyTicketIllustration className="w-36" />}
          title="No services found"
          description="Try another search or category."
        />
      )}
    </div>
  );
};

export default Explore;

"use client";

import { useState } from "react";
import PropertyCard from "./components/PropertyCard";
import { properties } from "./data/properties";

export default function Home() {
  const [mode, setMode] = useState<"buy" | "rent">("buy");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filtered = properties.filter((p) => {
    const matchesMode = p.type === mode;

    const matchesSearch =
      p.location.toLowerCase().includes(search.toLowerCase());

    const matchesMin =
      minPrice === "" || p.price >= Number(minPrice);

    const matchesMax =
      maxPrice === "" || p.price <= Number(maxPrice);

    return matchesMode && matchesSearch && matchesMin && matchesMax;
  });

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Header */}
      <header className="flex justify-between items-center px-8 py-5 bg-white border-b">
        <h1 className="text-xl font-bold">JE&S Real Estate</h1>

       <nav className="flex gap-6 text-sm">
  <button onClick={() => setMode("buy")}>Buy</button>
  <button onClick={() => setMode("rent")}>Rent</button>

  <a href="/favourites">Favourites ❤️</a>
</nav>
      </header>

      {/* Hero */}
      <section className="text-center py-10">
        <h2 className="text-4xl font-bold">
          Find your next home
        </h2>

        <p className="text-gray-600 mt-2">
          Search properties across the UK
        </p>

        {/* Search + Filters */}
        <div className="mt-6 flex flex-col md:flex-row gap-3 justify-center items-center">

          <input
            type="text"
            placeholder="Search by location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded w-64"
          />

          <input
            type="number"
            placeholder="Min price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="border px-3 py-2 rounded w-32"
          />

          <input
            type="number"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border px-3 py-2 rounded w-32"
          />
        </div>
      </section>

      {/* Listings */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h3 className="text-2xl font-semibold mb-6">
          {mode === "buy"
            ? "Properties for Sale"
            : "Properties to Rent"}
        </h3>

        {filtered.length === 0 ? (
          <p className="text-gray-500">
            No properties match your filters.
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { properties } from "../data/properties";

export default function FavoritesPage() {
  const [favs, setFavs] = useState<number[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favs") || "[]");
    setFavs(stored);
  }, []);

  const favoriteProperties = properties.filter((p) =>
    favs.includes(p.id)
  );

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">❤️ Saved Properties</h1>

      {favoriteProperties.length === 0 ? (
        <p className="text-gray-500">
          No saved properties yet.
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {favoriteProperties.map((property) => (
            <div key={property.id} className="border rounded-xl p-4 bg-white">
              <img
                src={property.image}
                className="h-40 w-full object-cover rounded"
              />

              <h2 className="font-semibold mt-2">
                {property.title}
              </h2>

              <p className="text-sm text-gray-500">
                {property.location}
              </p>

              <Link
                href={`/property/${property.id}`}
                className="text-blue-600 text-sm mt-2 inline-block"
              >
                View details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
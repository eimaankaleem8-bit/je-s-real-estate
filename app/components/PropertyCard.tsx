"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Property = {
  id: number;
  title: string;
  location: string;
  price: number;
  image: string;
  type: "buy" | "rent";
  featured?: boolean;
  bedrooms: number;
  bathrooms: number;
  area: number;
};

export default function PropertyCard({
  property,
}: {
  property: Property;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favs") || "[]");
    setSaved(favs.includes(property.id));
  }, [property.id]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem("favs") || "[]");

    let updated;

    if (favs.includes(property.id)) {
      updated = favs.filter((id: number) => id !== property.id);
      setSaved(false);
    } else {
      updated = [...favs, property.id];
      setSaved(true);
    }

    localStorage.setItem("favs", JSON.stringify(updated));
  };

  return (
    <div className="border rounded-xl overflow-hidden bg-white hover:shadow-lg transition">

      {/* Image */}
      <div className="relative h-48">
        <img
          src={property.image}
          className="w-full h-full object-cover"
          alt={property.title}
        />

        {/* Heart button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full shadow"
        >
          {saved ? "❤️" : "🤍"}
        </button>

        {property.featured && (
          <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">

        <h3 className="font-semibold text-lg">
          {property.title}
        </h3>

        <p className="text-sm text-gray-500">
          {property.location}
        </p>

        <p className="mt-2 font-bold">
          {property.type === "buy"
            ? `£${property.price.toLocaleString()}`
            : `£${property.price}/month`}
        </p>

        <div className="flex gap-4 text-sm text-gray-600 mt-3">
          <span>🛏 {property.bedrooms}</span>
          <span>🛁 {property.bathrooms}</span>
          <span>📐 {property.area} sqft</span>
        </div>

        <Link
          href={`/property/${property.id}`}
          className="inline-block mt-4 text-blue-600 text-sm"
        >
          View details →
        </Link>
      </div>
    </div>
  );
}
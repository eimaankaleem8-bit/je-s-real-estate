import { properties } from "../../data/properties";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const property = properties.find(
    (p) => String(p.id) === String(id)
  );

  if (!property) {
    notFound();
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <Link href="/" className="text-blue-600 underline">
        ← Back to listings
      </Link>

      <img
        src={property.image}
        alt={property.title}
        className="w-full h-[400px] object-cover rounded-xl mt-4"
      />

      <h1 className="text-3xl font-bold mt-6">
        {property.title}
      </h1>

      <p className="text-gray-500">{property.location}</p>

      <p className="text-2xl font-semibold mt-4">
        {property.type === "buy"
          ? `£${property.price.toLocaleString()}`
          : `£${property.price}/month`}
      </p>

      <p className="mt-6 text-gray-600">
        {property.description}
      </p>
    </main>
  );
}
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getProduct, formatPrice, products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProduct(slug);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link href="/" className="text-gray-600 underline hover:text-gray-900">
          Back to shop
        </Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 mb-8 inline-block">
        ← Back to shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className={`${product.color} rounded-2xl aspect-square flex items-center justify-center text-[120px]`}>
          {product.image}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-2xl font-medium text-gray-900 mb-6">{formatPrice(product.price)}</p>
          <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

          <ul className="space-y-2 mb-8">
            {product.details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="text-gray-400 mt-0.5">•</span>
                {detail}
              </li>
            ))}
          </ul>

          <button
            onClick={() => addItem(product)}
            className="bg-gray-900 text-white py-3 px-8 rounded-lg text-base font-medium hover:bg-gray-800 active:bg-gray-700 transition-colors"
          >
            Add to Cart — {formatPrice(product.price)}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-xl font-semibold mb-6">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {related.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group">
                <div className={`${p.color} rounded-2xl aspect-square flex items-center justify-center text-6xl mb-3 group-hover:scale-[1.02] transition-transform`}>
                  {p.image}
                </div>
                <p className="font-medium text-gray-900">{p.name}</p>
                <p className="text-sm text-gray-500">{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group">
      <Link href={`/products/${product.slug}`}>
        <div className={`${product.color} rounded-2xl aspect-square flex items-center justify-center text-7xl mb-4 group-hover:scale-[1.02] transition-transform duration-200`}>
          {product.image}
        </div>
      </Link>
      <div className="flex items-start justify-between gap-2">
        <div>
          <Link href={`/products/${product.slug}`} className="font-medium text-gray-900 hover:underline">
            {product.name}
          </Link>
          <p className="text-sm text-gray-500 mt-0.5">{product.category}</p>
        </div>
        <p className="font-medium text-gray-900 whitespace-nowrap">{formatPrice(product.price)}</p>
      </div>
      <button
        onClick={() => addItem(product)}
        className="mt-3 w-full bg-gray-900 text-white text-sm py-2.5 rounded-lg hover:bg-gray-800 active:bg-gray-700 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
}

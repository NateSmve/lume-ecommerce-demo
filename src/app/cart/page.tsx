"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            slug: i.product.slug,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Checkout failed");
        setLoading(false);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setError("No checkout URL returned");
        setLoading(false);
      }
    } catch {
      setError("Network error — please try again");
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-6xl mb-6">🛒</p>
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Add some items to get started.</p>
        <Link href="/" className="bg-gray-900 text-white py-3 px-8 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold mb-8">Your Cart</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div key={item.product.slug} className="flex items-center gap-4 pb-6 border-b border-gray-100">
            <div className={`${item.product.color} rounded-xl w-20 h-20 flex items-center justify-center text-3xl shrink-0`}>
              {item.product.image}
            </div>
            <div className="flex-1 min-w-0">
              <Link href={`/products/${item.product.slug}`} className="font-medium text-gray-900 hover:underline">
                {item.product.name}
              </Link>
              <p className="text-sm text-gray-500">{formatPrice(item.product.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.product.slug, item.quantity - 1)}
                className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product.slug, item.quantity + 1)}
                className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
              >
                +
              </button>
            </div>
            <p className="font-medium w-20 text-right">{formatPrice(item.product.price * item.quantity)}</p>
            <button onClick={() => removeItem(item.product.slug)} className="text-gray-400 hover:text-gray-600 text-sm">
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-lg font-semibold">{formatPrice(totalPrice)}</span>
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleCheckout}
          disabled={loading}
          className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 active:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Redirecting to Stripe..." : `Checkout — ${formatPrice(totalPrice)}`}
        </button>

        <div className="flex justify-between mt-4">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">
            ← Continue shopping
          </Link>
          <button onClick={clearCart} className="text-sm text-gray-400 hover:text-gray-600">
            Clear cart
          </button>
        </div>
      </div>
    </div>
  );
}

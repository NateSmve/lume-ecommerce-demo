"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

export default function OrderConfirmationPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <p className="text-6xl mb-6">✅</p>
      <h1 className="text-3xl font-bold mb-3">Order confirmed!</h1>
      <p className="text-gray-500 mb-2">
        Thank you for your demo purchase. This is a fictional store — no real charge was made.
      </p>
      <p className="text-sm text-gray-400 mb-8">
        In a real store, you&apos;d receive an email confirmation with tracking details.
      </p>
      <Link
        href="/"
        className="bg-gray-900 text-white py-3 px-8 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
      >
        Back to Shop
      </Link>
    </div>
  );
}

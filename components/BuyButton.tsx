"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { ProductOption } from "@/lib/product";

type BuyButtonProps = {
  option: ProductOption;
  children: ReactNode;
  className?: string;
};

export function checkoutHref(option: ProductOption) {
  const params = new URLSearchParams({
    option: option.id,
    quantity: String(option.quantity),
    pricePerPiece: String(option.pricePerPiece),
    totalPrice: String(option.totalPrice)
  });

  return `/checkout?${params.toString()}`;
}

export function BuyButton({ option, children, className = "" }: BuyButtonProps) {
  return (
    <Link
      href={checkoutHref(option)}
      className={`focus-ring inline-flex items-center justify-center rounded-full bg-blush-700 px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-blush-800 ${className}`}
    >
      {children}
    </Link>
  );
}

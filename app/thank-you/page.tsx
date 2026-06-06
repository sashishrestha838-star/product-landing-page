"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { formatMoney, product } from "@/lib/product";

function ThankYouContent() {
  const params = useSearchParams();
  const productName = params.get("productName") || product.name;
  const quantity = params.get("quantity") || "1";
  const totalPrice = Number(params.get("totalPrice") || product.options[0].totalPrice);

  return (
    <main className="flex min-h-screen items-center py-12">
      <section className="container-page max-w-3xl rounded-[30px] border border-blush-100 bg-white p-8 text-center shadow-soft md:p-12">
        <CheckCircle2 className="mx-auto h-16 w-16 text-blush-700" />
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-blush-700">Order received</p>
        <h1 className="mt-3 text-4xl font-black text-rosewood">Thank you for your order!</h1>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-rosewood/72">Our sales representative will call you soon to confirm your order.</p>

        <div className="mx-auto mt-8 max-w-xl rounded-[24px] bg-blush-50 p-5 text-left">
          <Detail label="Product ordered" value={productName} />
          <Detail label="Quantity" value={quantity} />
          <Detail label="Total price" value={formatMoney(totalPrice)} />
          <Detail label="Payment method" value="Cash On Delivery" />
        </div>

        <Link href="/" className="focus-ring mt-8 inline-flex items-center justify-center rounded-full bg-blush-700 px-7 py-3 font-bold text-white shadow-soft transition hover:bg-blush-800">
          Back to Home
        </Link>
      </section>
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex justify-between gap-4 border-b border-blush-100 py-3 last:border-b-0">
      <span className="text-rosewood/65">{label}</span>
      <strong className="text-right text-rosewood">{value}</strong>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="container-page py-12 font-bold">Loading order...</div>}>
      <ThankYouContent />
    </Suspense>
  );
}

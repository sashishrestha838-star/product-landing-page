"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useMemo, useState } from "react";
import { ArrowLeft, Lock, PackageCheck } from "lucide-react";
import { formatMoney, getOptionById, product } from "@/lib/product";

type Errors = Record<string, string>;

function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selected = useMemo(() => getOptionById(searchParams.get("option")), [searchParams]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = new FormData(event.currentTarget);
    const payload = {
      customerName: String(form.get("customerName") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
      location: String(form.get("location") || ""),
      productName: product.name,
      quantity: selected.quantity,
      pricePerPiece: selected.pricePerPiece,
      totalPrice: selected.totalPrice,
      notes: ""
    };

    setIsSubmitting(true);
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrors(data.errors || {});
        setMessage(data.message || "Order submission failed. Please try again.");
        return;
      }

      const params = new URLSearchParams({
        orderId: data.order.orderId,
        productName: data.order.productName,
        quantity: String(data.order.quantity),
        totalPrice: String(data.order.totalPrice)
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setMessage("Order submission failed. Please check your internet connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen py-8">
      <div className="container-page">
        <Link href="/" className="focus-ring inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold text-blush-800 hover:bg-white">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_390px]">
          <section className="rounded-[28px] border border-blush-100 bg-white p-6 shadow-soft md:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blush-700">Secure checkout</p>
            <h1 className="mt-3 text-3xl font-black text-rosewood md:text-4xl">Complete your Cash on Delivery order</h1>
            <p className="mt-3 leading-7 text-rosewood/70">Enter your contact details. Our sales representative will call you soon to confirm your order.</p>

            <form onSubmit={submitOrder} className="mt-8 grid gap-5">
              <Field label="Full Name" name="customerName" error={errors.customerName} autoComplete="name" />
              <Field label="Phone Number" name="phone" error={errors.phone} autoComplete="tel" inputMode="tel" />
              <Field label="Email Address" name="email" type="email" error={errors.email} autoComplete="email" />
              <label className="grid gap-2">
                <span className="text-sm font-bold text-rosewood">Exact Location</span>
                <textarea
                  name="location"
                  placeholder="Kindly share your exact location"
                  rows={4}
                  className="focus-ring resize-none rounded-2xl border border-blush-100 bg-blush-50 px-4 py-3 text-rosewood placeholder:text-rosewood/40"
                />
                {errors.location ? <span className="text-sm font-semibold text-red-600">{errors.location}</span> : null}
              </label>

              <div className="grid gap-4 rounded-[22px] border border-blush-100 bg-blush-50 p-5 sm:grid-cols-2">
                <ReadOnly label="Product Name" value={product.name} />
                <ReadOnly label="Quantity" value={selected.quantity} />
                <ReadOnly label="Price Per Piece" value={formatMoney(selected.pricePerPiece)} />
                <ReadOnly label="Total Price" value={formatMoney(selected.totalPrice)} />
              </div>

              {message ? <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{message}</div> : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="focus-ring inline-flex items-center justify-center rounded-full bg-blush-700 px-6 py-4 font-black text-white shadow-soft transition hover:bg-blush-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Submitting Order..." : "Order Now"}
              </button>
            </form>
          </section>

          <aside className="h-fit rounded-[28px] border border-blush-100 bg-white p-6 shadow-soft">
            <div className="flex items-center gap-3">
              <PackageCheck className="h-8 w-8 text-blush-700" />
              <div>
                <h2 className="font-black">Order Summary</h2>
                <p className="text-sm text-rosewood/65">Payment method: Cash On Delivery</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              <Summary label="Product" value={product.name} />
              <Summary label="Package" value={selected.label} />
              <Summary label="Quantity" value={selected.quantity} />
              <Summary label="Delivery" value="Free" />
              <Summary label="Total" value={formatMoney(selected.totalPrice)} strong />
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-blush-50 p-4 text-sm font-semibold text-rosewood/75">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-blush-700" />
              Your order details are sent securely to our backend only.
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Field({ label, name, error, type = "text", ...props }: { label: string; name: string; error?: string; type?: string; autoComplete?: string; inputMode?: "tel" }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold text-rosewood">{label}</span>
      <input
        name={name}
        type={type}
        className="focus-ring rounded-2xl border border-blush-100 bg-blush-50 px-4 py-3 text-rosewood placeholder:text-rosewood/40"
        {...props}
      />
      {error ? <span className="text-sm font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}

function ReadOnly({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-[0.14em] text-blush-700">{label}</div>
      <div className="mt-1 font-black text-rosewood">{value}</div>
    </div>
  );
}

function Summary({ label, value, strong }: { label: string; value: string | number; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 border-t border-blush-100 pt-3 ${strong ? "text-lg font-black text-blush-800" : "text-rosewood/75"}`}>
      <span>{label}</span>
      <span className="text-right font-bold">{value}</span>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="container-page py-12 font-bold">Loading checkout...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}

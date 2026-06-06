"use client";

import Image from "next/image";
import { Check, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { BuyButton } from "./BuyButton";
import { formatMoney, getOptionById, product } from "@/lib/product";

export function ProductShowcase() {
  const [activeImage, setActiveImage] = useState(0);
  const [optionId, setOptionId] = useState<"single" | "combo">("single");
  const option = useMemo(() => getOptionById(optionId), [optionId]);

  return (
    <section id="order" className="bg-white py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[1.04fr_.96fr] lg:items-center">
        <div>
          <div className="relative aspect-[1.18/1] overflow-hidden rounded-[28px] border border-blush-100 bg-blush-50 shadow-soft">
            <Image src={product.images[activeImage].src} alt={product.images[activeImage].alt} fill className="object-contain p-8" sizes="(max-width: 1024px) 100vw, 54vw" />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`focus-ring relative aspect-square overflow-hidden rounded-2xl border bg-white transition ${activeImage === index ? "border-blush-600 shadow-soft" : "border-blush-100 hover:border-blush-300"}`}
                aria-label={`Show product image ${index + 1}`}
              >
                <Image src={image.src} alt="" fill className="object-contain p-2" sizes="25vw" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blush-700">Offer details</p>
          <h2 className="mt-3 text-3xl font-bold text-rosewood md:text-4xl">{product.name}</h2>
          <p className="mt-4 text-base leading-7 text-rosewood/75">{product.shortDescription}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {product.benefits.slice(0, 6).map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-2xl bg-blush-50 px-4 py-3 text-sm font-semibold text-rosewood">
                <Check className="h-4 w-4 shrink-0 text-blush-700" />
                {benefit}
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-[24px] border border-blush-100 bg-white p-5 shadow-soft">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-sm text-rosewood/60 line-through">{formatMoney(product.regularPrice)}</div>
                <div className="text-4xl font-black text-blush-800">{formatMoney(option.totalPrice)}</div>
              </div>
              <div className="rounded-full bg-blush-100 px-4 py-2 text-sm font-bold text-blush-800">Free delivery</div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {product.options.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOptionId(item.id)}
                  className={`focus-ring rounded-2xl border p-4 text-left transition ${option.id === item.id ? "border-blush-700 bg-blush-50" : "border-blush-100 bg-white hover:border-blush-300"}`}
                >
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-blush-700">{item.badge}</span>
                  <span className="mt-1 block text-lg font-bold">{item.label}</span>
                  <span className="mt-1 block text-sm text-rosewood/65">{formatMoney(item.totalPrice)}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-blush-50 px-4 py-3">
              <span className="font-semibold">Quantity</span>
              <div className="flex items-center gap-3">
                <Minus className="h-4 w-4 text-blush-600" />
                <span className="w-8 text-center text-lg font-black">{option.quantity}</span>
                <Plus className="h-4 w-4 text-blush-600" />
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm text-rosewood/75">
              <div className="flex justify-between"><span>Price per piece</span><strong>{formatMoney(option.pricePerPiece)}</strong></div>
              <div className="flex justify-between"><span>Delivery fee</span><strong>Free</strong></div>
              <div className="flex justify-between border-t border-blush-100 pt-2 text-base text-rosewood"><span>Total</span><strong>{formatMoney(option.totalPrice)}</strong></div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BuyButton option={option} className="flex-1">Purchase Now</BuyButton>
              <BuyButton option={option} className="flex-1 bg-rosewood hover:bg-rosewood/90">Buy Now</BuyButton>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 text-sm font-semibold"><Truck className="h-5 w-5 text-blush-700" /> Fast delivery across Nepal</div>
            <div className="flex items-center gap-3 text-sm font-semibold"><ShieldCheck className="h-5 w-5 text-blush-700" /> Pay only after receiving</div>
          </div>
        </div>
      </div>
    </section>
  );
}

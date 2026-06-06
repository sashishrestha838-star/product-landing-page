import Image from "next/image";
import { ArrowRight, Check, Headphones, PackageCheck, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { BuyButton } from "@/components/BuyButton";
import { FAQ } from "@/components/FAQ";
import { ProductShowcase } from "@/components/ProductShowcase";
import { formatMoney, product } from "@/lib/product";

const defaultOption = product.options[0];

export default function HomePage() {
  return (
    <main>
      <header className="py-5">
        <nav className="container-page flex items-center justify-between">
          <Image src="/images/ever-glow-logo.png" alt="Ever Glow" width={150} height={52} priority className="h-12 w-auto object-contain" />
          <BuyButton option={defaultOption} className="px-5 py-2.5">Order Now</BuyButton>
        </nav>
      </header>

      <section className="pb-16 pt-8 md:pb-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-blush-800 shadow-soft">
              <Sparkles className="h-4 w-4" /> Light, non-greasy daily skincare
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-tight text-rosewood md:text-6xl">{product.name}</h1>
            <p className="mt-5 text-2xl font-bold text-blush-800">{product.headline}</p>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-rosewood/75">{product.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <BuyButton option={defaultOption}>Purchase Now <ArrowRight className="ml-2 h-4 w-4" /></BuyButton>
              <BuyButton option={product.options[1]} className="!bg-white !text-blush-800 ring-1 ring-blush-200 hover:!bg-blush-50">Order Combo</BuyButton>
            </div>
            <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
              {product.trust.slice(0, 3).map((item) => (
                <div key={item} className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-rosewood shadow-soft">{item}</div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[1.08/1] overflow-hidden rounded-[32px] border border-blush-100 bg-white shadow-soft">
              <Image src={product.images[0].src} alt={product.images[0].alt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 44vw" />
            </div>
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/92 px-5 py-4 shadow-soft backdrop-blur">
              <div className="text-sm text-rosewood/60 line-through">{formatMoney(product.regularPrice)}</div>
              <div className="text-2xl font-black text-blush-800">{formatMoney(defaultOption.totalPrice)}</div>
            </div>
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="bg-blush-50 py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blush-700">Why buy this product</p>
            <h2 className="mt-3 text-3xl font-bold text-rosewood md:text-4xl">Glow naturally with daily nourishment</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {product.benefits.map((benefit) => (
              <div key={benefit} className="rounded-[22px] border border-blush-100 bg-white p-5 shadow-soft">
                <Check className="h-5 w-5 text-blush-700" />
                <h3 className="mt-4 text-base font-bold leading-6">{benefit}</h3>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <BuyButton option={defaultOption}>Order Now</BuyButton>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blush-700">Real customer love</p>
            <h2 className="mt-3 text-3xl font-bold text-rosewood md:text-4xl">Trusted by skincare lovers</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {product.testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-[24px] border border-blush-100 bg-blush-50 p-6 shadow-soft">
                <div className="text-lg text-blush-700">★★★★★</div>
                <h3 className="mt-4 text-xl font-black">{testimonial.title}</h3>
                <p className="mt-3 leading-7 text-rosewood/72">"{testimonial.quote}"</p>
                <p className="mt-5 font-bold">- {testimonial.name}, {testimonial.location}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

      <section className="bg-rosewood py-16 text-white">
        <div className="container-page grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blush-200">Cash on Delivery available</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Ready for smoother, younger-looking skin?</h2>
            <div className="mt-5 grid gap-3 text-sm text-white/86 sm:grid-cols-3">
              <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Fast delivery</span>
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Pay on delivery</span>
              <span className="flex items-center gap-2"><Headphones className="h-4 w-4" /> Support call</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <BuyButton option={defaultOption} className="!bg-white !text-rosewood hover:!bg-blush-50">Purchase Now</BuyButton>
            <BuyButton option={product.options[1]} className="bg-blush-600 hover:bg-blush-700">Buy Combo</BuyButton>
          </div>
        </div>
      </section>

      <footer className="bg-white py-8">
        <div className="container-page flex flex-col gap-3 text-sm text-rosewood/65 sm:flex-row sm:items-center sm:justify-between">
          <span>{product.brandName} COD funnel</span>
          <span className="flex items-center gap-2"><PackageCheck className="h-4 w-4 text-blush-700" /> Free delivery, easy order process</span>
        </div>
      </footer>
    </main>
  );
}

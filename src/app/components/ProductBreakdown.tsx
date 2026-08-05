"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { CatalogProduct } from "@/lib/catalog";

const MAKING = 0.12;
const GST = 0.03;
const DIAMOND_RATE = 50000;
const FALLBACK = { g18: 10815, g22: 13219, silver: 235 };

const fmt = (v: number) => "₹" + new Intl.NumberFormat("en-IN").format(Math.round(v));

const HIGHLIGHTS = [
  "BIS Hallmarked",
  "Certified Jewellery",
  "Lifetime Exchange Policy",
  "Free Shipping & Easy Returns",
];

export function ProductBreakdown({ product }: { product: CatalogProduct }) {
  const [rate, setRate] = useState(FALLBACK);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_URL || "/api";
    fetch(`${base}/goldrate/getLatestGoldRate`)
      .then((r) => r.json())
      .then((d) => {
        if (d?.rate) {
          setRate({
            g18: Number(d.rate.gold18KT) || FALLBACK.g18,
            g22: Number(d.rate.gold22KT) || FALLBACK.g22,
            silver: Number(d.rate.silverRate) || FALLBACK.silver,
          });
        }
      })
      .catch(() => {});
  }, []);

  const isSilver = product.material === "Silver" || product.purity === "925 Silver";
  const isDiamond = product.material === "Diamond";
  const perGram = isSilver ? rate.silver : rate.g18;
  const metalLabel = isSilver ? "Silver rate" : "Gold rate (18K)";
  const goldWeight = product.goldWeight || parseFloat(String(product.weight || "").replace(/[^0-9.]/g, "")) || 0;

  const metalValue = goldWeight * perGram;
  const diamondValue = isDiamond ? product.stoneWeight * DIAMOND_RATE : 0;
  const base = metalValue + diamondValue;
  const making = base * MAKING;
  const gst = (base + making) * GST;
  const total = product.price || Math.round((base + making + gst) / 10) * 10;

  return (
    <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Price Breakup */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h2 className="text-xl font-serif text-gray-900 mb-4">Price Breakup</h2>
        <div className="space-y-3 text-sm">
          <Row label={`${metalLabel} (per gram)`} value={fmt(perGram)} />
          <Row label="Weight" value={`${goldWeight} g`} />
          <Row label="Metal value" value={fmt(metalValue)} />
          {isDiamond && product.stoneWeight > 0 && (
            <Row label={`Diamond (${product.stoneWeight} ct)`} value={fmt(diamondValue)} />
          )}
          <Row label="Making charges (12%)" value={fmt(making)} />
          <Row label="GST (3%)" value={fmt(gst)} />
          <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between">
            <span className="text-gray-900 font-medium">Total Price</span>
            <span className="text-lg font-bold text-[#E92247]">{fmt(total)}</span>
          </div>
        </div>
      </div>

      {/* Product Details + Highlights */}
      <div className="space-y-8">
        <div className="bg-gray-50 rounded-xl p-6">
          <h2 className="text-xl font-serif text-gray-900 mb-4">Product Details</h2>
          <ul className="space-y-3 text-sm">
            <Row label="Product Code" value={product.sku || product.id} />
            {product.category && <Row label="Category" value={product.category} />}
            {product.material && <Row label="Material" value={product.material} />}
            {product.weight && <Row label="Weight" value={product.weight} />}
            {product.purity && <Row label="Purity" value={product.purity} />}
          </ul>
        </div>

        <div className="bg-gray-50 rounded-xl p-6">
          <h2 className="text-xl font-serif text-gray-900 mb-4">Highlights</h2>
          <ul className="space-y-2">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-gray-700">
                <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex justify-between list-none">
      <span className="text-gray-600">{label}</span>
      <span className="text-gray-900 font-medium">{value}</span>
    </li>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const DIAMOND_RATE = 50000; // ₹ per carat
const MAKING = 1.12; // 12% making charge
const GST = 1.03; // 3% GST
const GOLD_18K_FALLBACK = 10815;

const fmt = (v: number) => new Intl.NumberFormat("en-IN").format(v);
const round10 = (v: number) => Math.round(v / 10) * 10;

interface LinkedProduct {
  id: string;
  material: string;
  amount: number;
}

/**
 * Product price with a Gold / Diamond toggle.
 * - If the product has a `linkedSku`, the other metal navigates to that real product.
 * - Otherwise it computes both prices from the piece's gold + stone weights and
 *   lets the user compare on the same page (calling onPriceChange for the cart).
 */
export function MetalPriceToggle({
  goldWeight,
  stoneWeight,
  basePrice,
  material,
  originalPrice,
  onPriceChange,
  linkedSku,
}: {
  goldWeight: number;
  stoneWeight: number;
  basePrice: number;
  material?: string;
  originalPrice?: number;
  onPriceChange?: (price: number) => void;
  linkedSku?: string;
}) {
  const router = useRouter();
  const [gold18k, setGold18k] = useState<number | null>(null);
  const [metal, setMetal] = useState<"Gold" | "Diamond">(material === "Gold" ? "Gold" : "Diamond");
  const [linked, setLinked] = useState<LinkedProduct | null>(null);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_URL || "/api";
    fetch(`${base}/goldrate/getLatestGoldRate`)
      .then((r) => r.json())
      .then((d) => setGold18k(d?.rate?.gold18KT ? Number(d.rate.gold18KT) : GOLD_18K_FALLBACK))
      .catch(() => setGold18k(GOLD_18K_FALLBACK));
  }, []);

  // Resolve the linked (counterpart) product by SKU for cross-navigation.
  useEffect(() => {
    if (!linkedSku) {
      setLinked(null);
      return;
    }
    const base = process.env.NEXT_PUBLIC_API_URL || "/api";
    fetch(`${base}/product/allProduct?lang=1`)
      .then((r) => r.json())
      .then((d) => {
        const lp = (d?.products ?? []).find((p: { sku?: string }) => p.sku === linkedSku);
        if (lp) {
          setLinked({
            id: lp._id,
            material: lp.material || (material === "Gold" ? "Diamond" : "Gold"),
            amount: Number(lp.amount) || 0,
          });
        }
      })
      .catch(() => {});
  }, [linkedSku, material]);

  const { goldPrice, diamondPrice, canToggle } = useMemo(() => {
    const rate = gold18k ?? GOLD_18K_FALLBACK;
    if (goldWeight <= 0) return { goldPrice: basePrice, diamondPrice: basePrice, canToggle: false };
    const gp = round10(goldWeight * rate * MAKING * GST);
    const dp = round10((goldWeight * rate + stoneWeight * DIAMOND_RATE) * MAKING * GST);
    return { goldPrice: gp, diamondPrice: dp, canToggle: stoneWeight > 0 && dp !== gp };
  }, [gold18k, goldWeight, stoneWeight, basePrice]);

  // In navigation mode the cart uses this product's real price; otherwise the computed one.
  const activePrice = linked ? basePrice : metal === "Gold" ? goldPrice : diamondPrice;
  useEffect(() => {
    onPriceChange?.(activePrice);
  }, [activePrice, onPriceChange]);

  const thisMetal = material || "Gold";
  const otherMetal = linked?.material || (thisMetal === "Gold" ? "Diamond" : "Gold");

  return (
    <div className="space-y-3">
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-gray-900">₹{fmt(activePrice)}</span>
        {originalPrice && originalPrice > activePrice && (
          <span className="text-lg text-gray-400 line-through">₹{fmt(originalPrice)}</span>
        )}
      </div>

      {linked ? (
        // Navigation mode: switch to the paired product
        <div>
          <p className="text-xs text-gray-500 mb-1.5">Also available in</p>
          <div className="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1">
            <button type="button" className="px-4 py-2 rounded-lg text-sm font-medium text-left bg-[#E92247] text-white">
              {thisMetal}
              <span className="block text-xs font-normal text-white/85">₹{fmt(basePrice)}</span>
            </button>
            <button
              type="button"
              onClick={() => router.push(`/products/${linked.id}`)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-left text-gray-700 hover:text-[#E92247]"
            >
              {otherMetal}
              <span className="block text-xs font-normal text-gray-500">
                {linked.amount ? `₹${fmt(linked.amount)}` : "View"}
              </span>
            </button>
          </div>
        </div>
      ) : (
        canToggle && (
          // Computed mode: compare gold vs diamond on the same piece
          <div>
            <p className="text-xs text-gray-500 mb-1.5">Available in</p>
            <div className="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-1 gap-1">
              {(["Gold", "Diamond"] as const).map((m) => {
                const p = m === "Gold" ? goldPrice : diamondPrice;
                const activeM = metal === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMetal(m)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium text-left transition-colors ${
                      activeM ? "bg-[#E92247] text-white" : "text-gray-700 hover:text-[#E92247]"
                    }`}
                  >
                    {m}
                    <span className={`block text-xs font-normal ${activeM ? "text-white/85" : "text-gray-500"}`}>
                      ₹{fmt(p)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, Loader2, MapPin, Package } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";
import { formatPrice } from "@/app/data/collections";
import { apiFetch } from "@/lib/apiClient";
import OrderStatusBadge from "../OrderStatusBadge";

interface OrderDetail {
  id: string;
  orderNumber: string;
  items: {
    productId: string;
    productName: string;
    image?: string;
    metal?: string;
    weight?: string;
    quantity: number;
    price: number;
  }[];
  shippingAddress: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  subtotal: number;
  shippingFee: number;
  couponCode?: string;
  discount?: number;
  totalAmount: number;
  delivery: string;
  paymentStatus: string;
  paid: boolean;
  razorpay_payment_id?: string;
  orderDate: string;
}

export default function OrderDetailClient({ orderId }: { orderId: string }) {
  const { isAuthenticated, isReady } = useAuth();
  const router = useRouter();

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && !isAuthenticated) router.replace(`/login?redirect=/orders/${orderId}`);
  }, [isReady, isAuthenticated, router, orderId]);

  useEffect(() => {
    if (!isReady || !isAuthenticated) return;

    let alive = true;

    apiFetch<{ order: OrderDetail }>(`/api/order/${orderId}`)
      .then((data) => alive && setOrder(data.order))
      .catch((err) => alive && setError(err instanceof Error ? err.message : "Could not load this order"))
      .finally(() => alive && setLoading(false));

    return () => {
      alive = false;
    };
  }, [isReady, isAuthenticated, orderId]);

  if (!isReady || loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-24 flex justify-center">
          <Loader2 className="w-8 h-8 text-[#E92247] animate-spin" />
        </div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <Package className="w-14 h-14 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-serif text-gray-900 mb-2">Order not found</h1>
          <p className="text-gray-600 mb-8">{error || "We couldn't find that order on your account."}</p>
          <Link href="/orders" className="inline-flex bg-[#E92247] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#d11f3f] transition-colors">
            Back to my orders
          </Link>
        </div>
      </main>
    );
  }

  const address = order.shippingAddress ?? {};

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/orders" className="flex items-center gap-1 text-sm text-gray-600 hover:text-[#E92247] transition-colors w-fit">
            <ChevronLeft className="w-4 h-4" />
            My orders
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl font-serif text-gray-900">{order.orderNumber}</h1>
              <p className="text-sm text-gray-500 mt-1">
                Placed{" "}
                {new Date(order.orderDate).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <OrderStatusBadge status={order.paymentStatus} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <h2 className="text-lg font-serif text-gray-900 px-6 py-4 border-b border-gray-200">Items</h2>
          <ul>
            {order.items.map((item) => (
              <li key={item.productId} className="flex gap-4 px-6 py-4 border-b border-gray-100 last:border-0">
                <div className="relative w-16 h-16 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                  {item.image ? (
                    <Image src={item.image} alt={item.productName} fill className="object-contain p-1" />
                  ) : (
                    <div className="w-full h-full grid place-items-center text-gray-300">
                      <Package className="w-6 h-6" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">{item.productName}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {[item.metal, item.weight].filter(Boolean).join(" · ")}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Qty {item.quantity}</p>
                </div>
                <p className="font-medium text-gray-900 whitespace-nowrap">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="px-6 py-4 bg-gray-50 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span className={order.shippingFee === 0 ? "text-green-600" : ""}>
                {order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)}
              </span>
            </div>
            {(order.discount ?? 0) > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Coupon {order.couponCode && <span className="font-medium">{order.couponCode}</span>}</span>
                <span>−{formatPrice(order.discount ?? 0)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold text-gray-900 pt-2 border-t border-gray-200">
              <span>Total</span>
              <span className="text-[#E92247]">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-serif text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E92247]" />
              Delivering to
            </h2>
            <address className="not-italic text-sm text-gray-600 space-y-1">
              <p className="text-gray-900 font-medium">
                {[address.firstName, address.lastName].filter(Boolean).join(" ")}
              </p>
              <p>{address.address}</p>
              <p>{[address.city, address.state].filter(Boolean).join(", ")} {address.zipCode}</p>
              <p>{address.country}</p>
              <p className="pt-2">{address.phone}</p>
              <p>{address.email}</p>
            </address>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-serif text-gray-900 mb-4">Payment</h2>
            <dl className="text-sm space-y-2">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Method</dt>
                <dd className="text-gray-900">
                  {order.delivery === "Cash" ? "Cash on delivery" : "Card / UPI / Netbanking"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Status</dt>
                <dd className={order.paid ? "text-green-600 font-medium" : "text-amber-600 font-medium"}>
                  {order.paid ? "Paid" : order.delivery === "Cash" ? "Pay on delivery" : "Awaiting payment"}
                </dd>
              </div>
              {order.razorpay_payment_id && (
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-500">Reference</dt>
                  <dd className="text-gray-900 font-mono text-xs break-all">{order.razorpay_payment_id}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}

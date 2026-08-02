"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronRight, CreditCard, Loader2, Package, Wallet } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";
import { formatPrice } from "@/app/data/collections";
import { apiFetch } from "@/lib/apiClient";
import OrderStatusBadge from "./OrderStatusBadge";

interface OrderSummary {
  id: string;
  orderNumber: string;
  items: { productName: string; quantity: number; image?: string }[];
  totalAmount: number;
  delivery: string;
  paymentStatus: string;
  paid: boolean;
  orderDate: string;
}

const AWAITING_PAYMENT = new Set(["pending", "failed"]);

export default function OrdersClient() {
  const { isAuthenticated, isReady } = useAuth();
  const router = useRouter();

  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && !isAuthenticated) router.replace("/login?redirect=/orders");
  }, [isReady, isAuthenticated, router]);

  useEffect(() => {
    if (!isReady || !isAuthenticated) return;

    let alive = true;

    apiFetch<{ orders: OrderSummary[] }>("/api/order/myorders")
      .then((data) => alive && setOrders(data.orders))
      .catch((err) => alive && setError(err instanceof Error ? err.message : "Could not load your orders"))
      .finally(() => alive && setLoading(false));

    return () => {
      alive = false;
    };
  }, [isReady, isAuthenticated]);

  if (!isReady || loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex justify-center">
          <Loader2 className="w-8 h-8 text-[#E92247] animate-spin" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-serif text-gray-900 mb-2">My orders</h1>
        <p className="text-gray-600 mb-6">Everything you&apos;ve ordered from Muliya.</p>

        {orders.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl px-5 py-4 shadow-sm">
              <p className="text-xs text-gray-500">Orders placed</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">{orders.length}</p>
            </div>
            <div className="bg-white rounded-xl px-5 py-4 shadow-sm">
              <p className="text-xs text-gray-500">Total spent</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">
                {/* Only orders actually paid for, so an abandoned checkout
                    doesn't inflate what the customer thinks they've spent. */}
                {formatPrice(orders.filter((o) => o.paid).reduce((sum, o) => sum + o.totalAmount, 0))}
              </p>
            </div>
            <div className="bg-white rounded-xl px-5 py-4 shadow-sm col-span-2 sm:col-span-1">
              <p className="text-xs text-gray-500">Awaiting payment</p>
              <p className="text-2xl font-semibold text-gray-900 mt-1">
                {orders.filter((o) => !o.paid && o.delivery === "Card").length}
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-700 rounded-lg px-4 py-3 mb-6 text-sm">{error}</div>
        )}

        {orders.length === 0 && !error ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <Package className="w-14 h-14 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-serif text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-6">When you place an order it will appear here.</p>
            <Link
              href="/collections"
              className="inline-flex bg-[#E92247] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#d11f3f] transition-colors"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {orders.map((order) => {
              const itemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);
              const thumbs = order.items.filter((i) => i.image).slice(0, 3);
              const needsPayment =
                !order.paid &&
                order.delivery === "Card" &&
                AWAITING_PAYMENT.has(order.paymentStatus?.toLowerCase());

              return (
                <li key={order.id}>
                  <Link
                    href={`/orders/${order.id}`}
                    className="group block bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                  >
                    {/* Header strip */}
                    <div className="flex items-center justify-between gap-3 flex-wrap px-5 py-3 bg-gray-50 border-b border-gray-100">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-medium text-gray-900">{order.orderNumber}</span>
                        <OrderStatusBadge status={order.paymentStatus} />
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(order.orderDate).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 p-5">
                      {/* Item thumbnails */}
                      <div className="flex -space-x-3 flex-shrink-0">
                        {thumbs.length > 0 ? (
                          thumbs.map((item, i) => (
                            <span
                              key={i}
                              className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-50 ring-2 ring-white"
                            >
                              <Image src={item.image!} alt="" fill className="object-cover" />
                            </span>
                          ))
                        ) : (
                          <span className="w-14 h-14 rounded-lg bg-gray-50 grid place-items-center text-gray-300 ring-2 ring-white">
                            <Package className="w-6 h-6" />
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 truncate">
                          {order.items.map((i) => i.productName).slice(0, 2).join(", ")}
                          {order.items.length > 2 && ` +${order.items.length - 2} more`}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5 flex-wrap">
                          <span>{itemCount} item{itemCount === 1 ? "" : "s"}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            {order.delivery === "Cash" ? (
                              <><Wallet className="w-3 h-3" /> Cash on delivery</>
                            ) : (
                              <><CreditCard className="w-3 h-3" /> {order.paid ? "Paid online" : "Payment pending"}</>
                            )}
                          </span>
                        </p>

                        {needsPayment && (
                          <p className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1 mt-2 inline-block">
                            This order hasn&apos;t been paid yet
                          </p>
                        )}
                      </div>

                      <div className="text-right flex-shrink-0">
                        <p className="font-semibold text-gray-900">{formatPrice(order.totalAmount)}</p>
                        <span className="text-xs text-[#E92247] inline-flex items-center gap-0.5 mt-1 group-hover:gap-1.5 transition-all">
                          View details
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}

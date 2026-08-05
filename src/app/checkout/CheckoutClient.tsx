"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useRazorpay } from "react-razorpay";
import {
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Package,
  Phone,
  Tag,
  Truck,
  User,
  X,
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { useAuth } from "@/app/context/AuthContext";
import { formatPrice } from "@/app/data/collections";
import { ApiError, apiFetch } from "@/lib/apiClient";

type Step = "shipping" | "payment" | "confirmation";
type PaymentMethod = "cod" | "card";

interface ShippingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

interface CreatedOrder {
  id: string;
  orderNumber: string;
  totalAmount: number;
}

interface AppliedCoupon {
  code: string;
  description: string;
  discount: number;
}

const EMPTY_SHIPPING: ShippingDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

const inputClass =
  "w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#E92247]/20 focus:border-[#E92247] outline-none";

export default function CheckoutClient() {
  const { items, totalItems, totalPrice, clearCart, isHydrated } = useCart();
  const { user, isAuthenticated, isReady } = useAuth();
  const router = useRouter();
  const { Razorpay } = useRazorpay();

  const [step, setStep] = useState<Step>("shipping");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [isProcessing, setIsProcessing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<CreatedOrder | null>(null);
  const [shipping, setShipping] = useState<ShippingDetails>(EMPTY_SHIPPING);

  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<AppliedCoupon | null>(null);
  const [couponError, setCouponError] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  // Checkout creates an order against the signed-in account, so require a session.
  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login?redirect=/checkout");
    }
  }, [isReady, isAuthenticated, router]);

  // Prefill from the account so customers don't retype what we already know.
  useEffect(() => {
    if (!user) return;
    setShipping((prev) => ({
      ...prev,
      firstName: prev.firstName || user.firstname || "",
      lastName: prev.lastName || user.lastname || "",
      email: prev.email || user.email || "",
      phone: prev.phone || user.phone || "",
    }));
  }, [user]);

  if (!isReady || !isHydrated) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex justify-center">
          <Loader2 className="w-8 h-8 text-[#E92247] animate-spin" />
        </div>
      </main>
    );
  }

  if (items.length === 0 && step !== "confirmation") {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-serif text-gray-900 mb-2">Your bag is empty</h1>
          <p className="text-gray-600 mb-8">Add something you love to continue to checkout.</p>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 bg-[#E92247] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#d11f3f] transition-colors"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  const setField = (field: keyof ShippingDetails) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setShipping((prev) => ({ ...prev, [field]: e.target.value }));

  const cartPayload = () => items.map((item) => ({ productId: item.id, quantity: item.quantity }));

  const handleApplyCoupon = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    const code = couponInput.trim();
    if (!code) return;

    setCheckingCoupon(true);
    setCouponError("");

    try {
      const data = await apiFetch<{ coupon: AppliedCoupon }>("/api/coupon/validate", {
        method: "POST",
        body: { code, items: cartPayload() },
      });

      setCoupon(data.coupon);
      setCouponInput("");
      toast.success(`Coupon ${data.coupon.code} applied`);
    } catch (err) {
      setCoupon(null);
      setCouponError(err instanceof Error ? err.message : "Could not apply that coupon");
    } finally {
      setCheckingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponError("");
  };

  const discount = coupon?.discount ?? 0;
  const payableTotal = Math.max(0, totalPrice - discount);

  // Break the cart total back into metal value + making + GST
  // (item prices already include 12% making and 3% GST).
  const MAKING_RATE = 0.12;
  const GST_RATE = 0.03;
  const baseValue = totalPrice / ((1 + MAKING_RATE) * (1 + GST_RATE));
  const makingCharge = baseValue * MAKING_RATE;
  const gstAmount = baseValue * (1 + MAKING_RATE) * GST_RATE;

  /** Creates the order server-side. Prices and the coupon are recalculated there. */
  const createOrder = async (delivery: "Cash" | "Card"): Promise<CreatedOrder> => {
    const data = await apiFetch<{ success: boolean; order: CreatedOrder }>("/api/order/create", {
      method: "POST",
      body: {
        delivery,
        couponCode: coupon?.code,
        items: cartPayload(),
        shippingAddress: {
          firstName: shipping.firstName,
          lastName: shipping.lastName,
          email: shipping.email,
          phone: shipping.phone,
          address: shipping.address,
          city: shipping.city,
          state: shipping.state,
          zipCode: shipping.pincode,
          country: "India",
        },
      },
    });

    return data.order;
  };

  const finish = (order: CreatedOrder, message: string) => {
    setPlacedOrder(order);
    setStep("confirmation");
    clearCart({ silent: true });
    toast.success(message);
  };

  const payWithRazorpay = async (order: CreatedOrder) => {
    if (!Razorpay) {
      throw new Error("The payment window could not be loaded. Please try again.");
    }

    // Real Razorpay order, created server-side — this is what makes the
    // signature check on the way back meaningful.
    const session = await apiFetch<{
      keyId: string;
      razorpayOrderId: string;
      amount: number;
      currency: string;
    }>("/api/payment/create-order", {
      method: "POST",
      body: { orderId: order.id },
    });

    await new Promise<void>((resolve, reject) => {
      const rzp = new Razorpay({
        key: session.keyId,
        amount: session.amount,
        currency: session.currency as "INR",
        name: "Muliya Gold & Diamonds",
        description: `Order ${order.orderNumber}`,
        image: "/images/Logo-1.svg",
        order_id: session.razorpayOrderId,
        prefill: {
          name: `${shipping.firstName} ${shipping.lastName}`.trim(),
          email: shipping.email,
          contact: shipping.phone,
        },
        notes: `${shipping.address}, ${shipping.city}, ${shipping.state} - ${shipping.pincode}`,
        theme: { color: "#E92247" },
        modal: {
          ondismiss: () => reject(new Error("Payment cancelled")),
        },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            // The order is only marked paid once the server verifies this.
            await apiFetch("/api/payment/verify", {
              method: "POST",
              body: {
                orderId: order.id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
            });
            resolve();
          } catch (err) {
            reject(err instanceof Error ? err : new Error("Payment could not be verified"));
          }
        },
      });

      rzp.on("payment.failed", (response: { error: { description: string } }) => {
        reject(new Error(response.error?.description || "Payment failed"));
      });

      rzp.open();
    });
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      if (paymentMethod === "cod") {
        const order = await createOrder("Cash");
        finish(order, `Order ${order.orderNumber} placed.`);
        return;
      }

      const order = await createOrder("Card");
      await payWithRazorpay(order);
      finish(order, `Payment received. Order ${order.orderNumber} confirmed.`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";

      if (err instanceof ApiError && err.status === 401) {
        toast.error("Your session expired. Please sign in again.");
        router.push("/login?redirect=/checkout");
        return;
      }

      // A cancelled payment leaves a Pending order the customer can retry.
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (step === "confirmation") {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-serif text-gray-900 mb-2">Order confirmed</h1>
            {placedOrder && (
              <p className="text-sm text-gray-500 mb-4">
                Reference <span className="font-medium text-gray-900">{placedOrder.orderNumber}</span>
              </p>
            )}
            <p className="text-gray-600 mb-8">
              Thank you for your purchase. We&apos;ll email you as soon as it ships.
            </p>
            <div className="space-y-3">
              <Link
                href={placedOrder ? `/orders/${placedOrder.id}` : "/orders"}
                className="block w-full bg-[#E92247] text-white py-3 rounded-lg font-medium hover:bg-[#d11f3f] transition-colors"
              >
                View order
              </Link>
              <Link
                href="/collections"
                className="block w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/cart" className="flex items-center gap-1 text-sm text-gray-600 hover:text-[#E92247] transition-colors w-fit">
            <ChevronLeft className="w-4 h-4" />
            Back to bag
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${step === "shipping" ? "text-[#E92247]" : "text-green-600"}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === "shipping" ? "bg-[#E92247] text-white" : "bg-green-100"}`}>
                <Truck className="w-4 h-4" />
              </div>
              <span className="font-medium hidden sm:inline">Shipping</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-200" />
            <div className={`flex items-center gap-2 ${step === "payment" ? "text-[#E92247]" : "text-gray-400"}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === "payment" ? "bg-[#E92247] text-white" : "bg-gray-100"}`}>
                <CreditCard className="w-4 h-4" />
              </div>
              <span className="font-medium hidden sm:inline">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === "shipping" ? (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-serif text-gray-900 mb-6 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#E92247]" />
                  Shipping details
                </h2>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep("payment");
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input id="firstName" type="text" required value={shipping.firstName} onChange={setField("firstName")} className={`${inputClass} pl-10`} placeholder="Priya" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                      <input id="lastName" type="text" required value={shipping.lastName} onChange={setField("lastName")} className={inputClass} placeholder="Sharma" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input id="email" type="email" required value={shipping.email} onChange={setField("email")} className={`${inputClass} pl-10`} placeholder="you@example.com" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input id="phone" type="tel" required value={shipping.phone} onChange={setField("phone")} className={`${inputClass} pl-10`} placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea id="address" required rows={3} value={shipping.address} onChange={setField("address")} className={`${inputClass} resize-none`} placeholder="Flat, building, street, area" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input id="city" type="text" required value={shipping.city} onChange={setField("city")} className={inputClass} placeholder="Bengaluru" />
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State</label>
                      <input id="state" type="text" required value={shipping.state} onChange={setField("state")} className={inputClass} placeholder="Karnataka" />
                    </div>
                    <div>
                      <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-1">PIN code</label>
                      <input id="pincode" type="text" required inputMode="numeric" pattern="[0-9]{6}" title="Enter a 6-digit PIN code" value={shipping.pincode} onChange={setField("pincode")} className={inputClass} placeholder="560001" />
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-[#E92247] text-white py-4 rounded-lg font-medium hover:bg-[#d11f3f] transition-colors mt-6">
                    Continue to payment
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-serif text-gray-900 mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#E92247]" />
                  Payment method
                </h2>

                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  <label htmlFor="cod" className={`block border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === "cod" ? "border-[#E92247] bg-[#E92247]/5" : "border-gray-200 hover:border-gray-300"}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" id="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="w-4 h-4 accent-[#E92247]" />
                      <span className="font-medium text-gray-900">Cash on delivery</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-7 mt-1">Pay in cash when your order arrives.</p>
                  </label>

                  <label htmlFor="card" className={`block border rounded-lg p-4 cursor-pointer transition-colors ${paymentMethod === "card" ? "border-[#E92247] bg-[#E92247]/5" : "border-gray-200 hover:border-gray-300"}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" id="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} className="w-4 h-4 accent-[#E92247]" />
                      <span className="font-medium text-gray-900">Card, UPI or netbanking</span>
                    </div>
                    <p className="text-sm text-gray-600 ml-7 mt-1 flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      Secured by Razorpay.
                    </p>
                  </label>

                  <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <button type="button" onClick={() => setStep("shipping")} disabled={isProcessing} className="flex-1 border border-gray-300 text-gray-700 py-4 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50">
                      Back
                    </button>
                    <button type="submit" disabled={isProcessing} className="flex-1 bg-[#E92247] text-white py-4 rounded-lg font-medium hover:bg-[#d11f3f] transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                      {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
                      {isProcessing
                        ? "Processing…"
                        : paymentMethod === "card"
                          ? `Pay ${formatPrice(payableTotal)}`
                          : "Place order"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-serif text-gray-900 mb-6">Order summary</h2>

              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative w-16 h-16 flex-shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image}
                          /* Decorative: the product name is right next to it.
                             A real alt here renders as duplicate text whenever
                             the image 404s. */
                          alt=""
                          fill
                          className="object-contain p-1"
                        />
                      ) : (
                        <div className="w-full h-full grid place-items-center text-gray-300">
                          <Package className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      <p className="text-sm text-[#E92247] font-medium">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="border-t border-gray-200 pt-4 mb-4">
                {coupon ? (
                  <div className="flex items-start gap-3 bg-green-50 rounded-lg px-3 py-2.5">
                    <Tag className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-green-800">{coupon.code} applied</p>
                      {coupon.description && (
                        <p className="text-xs text-green-700 truncate">{coupon.description}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-green-700 hover:text-green-900 flex-shrink-0"
                      aria-label={`Remove coupon ${coupon.code}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <label htmlFor="coupon" className="block text-sm font-medium text-gray-700 mb-2">
                      Have a coupon?
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="coupon"
                        type="text"
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value.toUpperCase());
                          setCouponError("");
                        }}
                        onKeyDown={(e) => {
                          // The summary sits inside the page, not the checkout
                          // form — Enter must not submit the payment step.
                          if (e.key === "Enter") handleApplyCoupon(e);
                        }}
                        placeholder="Enter code"
                        autoCapitalize="characters"
                        className="flex-1 min-w-0 px-3 py-2 border border-gray-200 rounded-lg text-sm uppercase focus:ring-2 focus:ring-[#E92247]/20 focus:border-[#E92247] outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        disabled={checkingCoupon || !couponInput.trim()}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 flex items-center gap-2"
                      >
                        {checkingCoupon && <Loader2 className="w-3 h-3 animate-spin" />}
                        Apply
                      </button>
                    </div>
                    {couponError && <p className="text-xs text-red-600 mt-2">{couponError}</p>}
                  </>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Metal / stone value</span>
                  <span>{formatPrice(Math.round(baseValue))}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Making charges (12%)</span>
                  <span>{formatPrice(Math.round(makingCharge))}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>GST (3%)</span>
                  <span>{formatPrice(Math.round(gstAmount))}</span>
                </div>
                <div className="flex justify-between text-gray-900 text-sm font-medium border-t border-gray-100 pt-2">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-sm">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600 text-sm">
                    <span>Coupon {coupon?.code}</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between text-lg font-semibold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#E92247]">{formatPrice(payableTotal)}</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Final pricing is confirmed against live rates when your order is placed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

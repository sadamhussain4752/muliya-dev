const TONES: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  "order placed": "bg-amber-50 text-amber-700",
  "on hold": "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-blue-50 text-blue-700",
  shipped: "bg-blue-50 text-blue-700",
  "out for delivery": "bg-blue-50 text-blue-700",
  delivered: "bg-green-50 text-green-700",
  completed: "bg-green-50 text-green-700",
  canceled: "bg-red-50 text-red-700",
  cancelled: "bg-red-50 text-red-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-red-50 text-red-700",
  returned: "bg-gray-100 text-gray-700",
};

export default function OrderStatusBadge({ status }: { status: string }) {
  const tone = TONES[status?.toLowerCase()] ?? "bg-gray-100 text-gray-700";

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tone}`}>
      {status}
    </span>
  );
}

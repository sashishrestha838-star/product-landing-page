export type OrderInput = {
  customerName: string;
  phone: string;
  email: string;
  location: string;
  productName: string;
  quantity: number;
  pricePerPiece: number;
  totalPrice: number;
  notes?: string;
};

export type OrderRecord = OrderInput & {
  orderId: string;
  dateTime: string;
  paymentMethod: "Cash On Delivery";
  orderStatus: "New Order";
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateOrderInput(value: unknown): { data?: OrderInput; errors?: Record<string, string> } {
  const input = (value ?? {}) as Partial<Record<keyof OrderInput, unknown>>;
  const errors: Record<string, string> = {};

  const customerName = String(input.customerName ?? "").trim();
  const phone = String(input.phone ?? "").trim();
  const email = String(input.email ?? "").trim();
  const location = String(input.location ?? "").trim();
  const productName = String(input.productName ?? "").trim();
  const quantity = Number(input.quantity);
  const pricePerPiece = Number(input.pricePerPiece);
  const totalPrice = Number(input.totalPrice);
  const notes = String(input.notes ?? "").trim();

  if (!customerName) errors.customerName = "Full name is required.";
  if (!phone) errors.phone = "Phone number is required.";
  if (!emailRegex.test(email)) errors.email = "Please enter a valid email address.";
  if (!location) errors.location = "Exact location is required.";
  if (!productName) errors.productName = "Product name is required.";
  if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = "Quantity must be at least 1.";
  if (!Number.isFinite(pricePerPiece) || pricePerPiece <= 0) errors.pricePerPiece = "Price per piece must be valid.";
  if (!Number.isFinite(totalPrice) || totalPrice <= 0) errors.totalPrice = "Total price must be valid.";

  if (Object.keys(errors).length) return { errors };

  return {
    data: {
      customerName,
      phone,
      email,
      location,
      productName,
      quantity,
      pricePerPiece,
      totalPrice,
      notes
    }
  };
}

export function createOrderRecord(input: OrderInput): OrderRecord {
  const now = new Date();

  return {
    ...input,
    orderId: `EG-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    dateTime: now.toLocaleString("en-NP", { timeZone: "Asia/Kathmandu" }),
    paymentMethod: "Cash On Delivery",
    orderStatus: "New Order"
  };
}

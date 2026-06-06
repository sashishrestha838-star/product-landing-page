import { NextResponse } from "next/server";
import { appendOrderToSheet } from "@/lib/googleSheets";
import { createOrderRecord, validateOrderInput } from "@/lib/orderSchema";
import { sendOrderEmails } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const allowedOrigin = process.env.FRONTEND_URL;
    const requestOrigin = request.headers.get("origin");

    if (allowedOrigin && requestOrigin && requestOrigin !== allowedOrigin) {
      return NextResponse.json({ success: false, message: "This origin is not allowed." }, { status: 403 });
    }

    const body = await request.json();
    const result = validateOrderInput(body);

    if (!result.data) {
      return NextResponse.json({ success: false, message: "Please fix the highlighted fields.", errors: result.errors }, { status: 400 });
    }

    const order = createOrderRecord(result.data);

    await appendOrderToSheet(order);
    await sendOrderEmails(order);

    return NextResponse.json({ success: true, order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Order submission failed.";
    console.error("Order submission failed:", error);
    return NextResponse.json(
      {
        success: false,
        message: `Order submission failed. ${message}`
      },
      { status: 500 }
    );
  }
}

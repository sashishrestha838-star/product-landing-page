import { formatMoney, product } from "./product";
import type { OrderRecord } from "./orderSchema";

const brand = process.env.BRAND_NAME || product.brandName;
const supportEmail = process.env.EMAIL_FROM || process.env.BUSINESS_EMAIL || "";

function shell(content: string) {
  return `
  <div style="margin:0;padding:0;background:#fff7f9;font-family:Arial,Helvetica,sans-serif;color:#3a1c26;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fff7f9;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border:1px solid #ffd3df;border-radius:18px;overflow:hidden;">
            <tr>
              <td style="background:#b8275e;color:#ffffff;padding:24px 28px;">
                <div style="font-size:13px;letter-spacing:1px;text-transform:uppercase;opacity:.85;">${brand}</div>
                <div style="font-size:26px;font-weight:700;margin-top:6px;">Order Update</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">${content}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </div>`;
}

function row(label: string, value: string | number) {
  return `
    <tr>
      <td style="padding:9px 0;color:#7f2248;font-size:13px;">${label}</td>
      <td style="padding:9px 0;text-align:right;font-weight:700;font-size:14px;">${value}</td>
    </tr>`;
}

export function businessOrderEmail(order: OrderRecord) {
  return shell(`
    <h1 style="font-size:24px;margin:0 0 10px;">New product order received</h1>
    <p style="margin:0 0 20px;line-height:1.6;color:#6b4352;">A new Cash on Delivery order is ready for confirmation.</p>
    <div style="display:inline-block;background:#ffeaf0;color:#982350;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px;">${order.orderStatus}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:20px;border-top:1px solid #ffd3df;border-bottom:1px solid #ffd3df;">
      ${row("Order ID", order.orderId)}
      ${row("Date & Time", order.dateTime)}
      ${row("Customer Name", order.customerName)}
      ${row("Phone Number", order.phone)}
      ${row("Email Address", order.email)}
      ${row("Exact Location", order.location)}
      ${row("Product Name", order.productName)}
      ${row("Quantity", order.quantity)}
      ${row("Price Per Piece", formatMoney(order.pricePerPiece))}
      ${row("Total Price", formatMoney(order.totalPrice))}
      ${row("Payment Method", order.paymentMethod)}
    </table>
    <div style="margin-top:22px;background:#fff7f9;border-left:4px solid #b8275e;padding:16px;border-radius:10px;font-weight:700;">
      Please call the customer soon to confirm this order.
    </div>
  `);
}

export function customerOrderEmail(order: OrderRecord) {
  return shell(`
    <h1 style="font-size:24px;margin:0 0 10px;">Thank you for your order.</h1>
    <p style="margin:0 0 18px;line-height:1.6;color:#6b4352;">Hi ${order.customerName}, we have received your order successfully.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-top:1px solid #ffd3df;border-bottom:1px solid #ffd3df;">
      ${row("Order ID", order.orderId)}
      ${row("Product", order.productName)}
      ${row("Quantity", order.quantity)}
      ${row("Total Price", formatMoney(order.totalPrice))}
      ${row("Payment Method", order.paymentMethod)}
    </table>
    <p style="margin:22px 0 0;line-height:1.6;color:#6b4352;">Our sales representative will call you soon to confirm your order.</p>
    <p style="margin:18px 0 0;line-height:1.6;color:#6b4352;">For support, reply to this email${supportEmail ? ` or contact ${supportEmail}` : ""}.</p>
    <p style="margin:18px 0 0;font-weight:700;">Thank you,<br>${brand}</p>
  `);
}

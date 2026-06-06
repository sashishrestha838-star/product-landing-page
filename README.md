# Ever Glow Cash on Delivery Funnel

This is a complete Next.js App Router sales funnel for **Ever Glow Anti Wrinkle Cream**.

## Recommended Tech Stack

- Next.js App Router for landing page, checkout, thank-you page, and `/api/order`
- Tailwind CSS for responsive premium light-pink styling
- Google Sheets API with a service account for order storage
- Nodemailer with Gmail SMTP for order notification emails
- Environment variables for all private credentials

## Order Flow

1. Customer chooses the 1-piece or 2-piece combo offer on the landing page.
2. The selected product, quantity, price per piece, and total price are passed to `/checkout`.
3. Customer enters name, phone, email, and exact location.
4. Checkout posts the order to `/api/order`.
5. The API validates the order, generates an order ID, writes to Google Sheets, sends the business email, sends the customer email, then returns success.
6. Checkout redirects the customer to `/thank-you`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
BUSINESS_EMAIL=sashishrestha838@gmail.com
EMAIL_FROM=sashishrestha838@gmail.com
BRAND_NAME=Ever Glow

GOOGLE_SHEET_ID=
GOOGLE_SHEET_TAB_NAME=Ever Glow Order
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=sashishrestha838@gmail.com
SMTP_PASS=

EMAIL_SERVICE_API_KEY=

FRONTEND_URL=http://localhost:3000
```

For Gmail, use an app password, not your normal Gmail password.

## Google Spreadsheet Setup

1. Create a Google Spreadsheet.
2. Create a sheet/tab named `Ever Glow Order`.
3. Add these columns in row 1:

```text
Order ID
Date & Time
Customer Name
Phone Number
Email Address
Exact Location
Product Name
Quantity
Price Per Piece
Total Price
Payment Method
Order Status
Notes
```

4. Enable filters from Google Sheets: select the header row, then choose **Data > Create a filter**.
5. Add a dropdown for `Order Status`: select the Order Status column cells, choose **Insert > Dropdown**, and add:
   - New Order
   - Order Confirmed
   - Order Ongoing
   - Delivered
   - Cancelled
6. Get the Sheet ID from the spreadsheet URL. It is the long ID between `/d/` and `/edit`.
7. Create a Google Cloud service account and enable the Google Sheets API.
8. Add the service account email to `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
9. Add the private key to `GOOGLE_PRIVATE_KEY`. Keep the `\n` line breaks if pasting into Vercel.
10. Share the Google Sheet with the service account email and give it Editor access.

The API also writes the header row automatically to `A1:M1`, but adding it manually first is recommended.

## Email Setup

The project uses Nodemailer SMTP. For Gmail:

1. Enable 2-Step Verification on your Google account.
2. Create an app password.
3. Set:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-gmail-address
SMTP_PASS=your-gmail-app-password
EMAIL_FROM=your-gmail-address
BUSINESS_EMAIL=your-order-receiving-email
```

The business notification email goes to `BUSINESS_EMAIL`. The customer receives an order confirmation email at the email they enter during checkout.

## Testing Order Submission

1. Install dependencies:

```bash
npm install
```

2. Add `.env.local` with valid Google and SMTP credentials.
3. Start the dev server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.
5. Click a Purchase/Order/Buy button.
6. Fill out checkout and submit.
7. Confirm:
   - A new row appears in Google Sheets.
   - The business Gmail receives the order notification.
   - The customer email receives the order received email.
   - The browser redirects to `/thank-you`.

If credentials are missing or incorrect, the checkout page shows a clear error and does not redirect.

## Deploying on Vercel

1. Push the project to GitHub.
2. Import it into Vercel.
3. Add every variable from `.env.example` in **Project Settings > Environment Variables**.
4. Set `NEXT_PUBLIC_SITE_URL` and `FRONTEND_URL` to your production domain.
5. For `GOOGLE_PRIVATE_KEY`, paste the full private key with escaped newline characters, or paste the multiline value if Vercel preserves it.
6. Deploy.
7. Place a real test order after deployment.

## Editing Product Content

Product copy, benefits, prices, testimonials, FAQ, images, and package options live in:

```text
lib/product.ts
```

The product reel section was intentionally not added because no reel links were provided.

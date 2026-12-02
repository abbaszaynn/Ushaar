# Orders to Google Sheets: setup

Every website order becomes a row in a Google Sheet you own, with an optional email alert.
It's free, needs no extra accounts, and you can share the sheet with whoever packs orders.
Takes about 10 minutes.

## What you get

| Received (PKT) | Order ref | Status | Name | Phone | WhatsApp | City | Address | Email | Items | Subtotal | Delivery | Total | Notes | Payment |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|

- **Status** is a dropdown: New → Confirmed → Dispatched → Delivered (or Cancelled / Returned).
- **WhatsApp** is a one-click "Message" link to the customer, for confirming the order before dispatch.
- Email alert per order (optional), e.g. "New Ushar order USH-7K3QX9: Rs 3,700 (Lahore)".

## Steps

1. **Create the sheet.** Go to sheets.new while signed in to the Google account that should own the orders
   (a business account is better than a personal one). Name it something like "Ushar Orders".

2. **Add the script.** In the sheet: **Extensions → Apps Script**. Delete everything in `Code.gs`, paste the whole
   contents of `integrations/google-sheets/Code.gs` from the website project, then click **Save** (disk icon).

3. **Connect it.** Go back to the sheet tab and reload the page. A new **Ushar** menu appears.
   Click **Ushar → Connect website…**.
   - Google asks you to authorise the script the first time. It's your own script, so choose your account →
     **Advanced → Go to (project name) → Allow**. Then click the menu item again.
   - Paste the `ORDER_WEBHOOK_SECRET` value from the website's `.env.local` file.
   - Enter the email address for order alerts, or leave it empty.
   An **Orders** tab is created.

4. **Deploy it.** In the Apps Script tab: **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**. This is required so the website can reach it. Requests without
     the website's signature are rejected, so nobody else can add orders.

   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

5. **Tell the website.** Put the URL in `ORDER_WEBHOOK_URL`, and the secret in `ORDER_WEBHOOK_SECRET`:
   - locally in `.env.local`,
   - and in your hosting dashboard (environment variables) for the live site, then redeploy the site.

6. **Test.** Place a test order on the site. A row should appear within a few seconds. Delete the test row afterwards.

## Good to know

- **Editing the script later:** after any change, use **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**.
  This keeps the same URL. A *new deployment* would create a new URL, which you'd then have to update on the website.
- **Changing the secret:** generate a new one, update it on the website (and host), then run **Ushar → Connect website…** again.
- **If the sheet can't be reached** (Google outage, script error), the website tells the customer it couldn't place the order
  and offers WhatsApp. Orders are never silently lost.
- **Don't rename** the Orders tab or reorder its first columns. The script looks orders up by the "Order ref" column (B)
  to skip duplicates. Adding your own columns to the right is fine.
- **Email limit:** free Google accounts can send about 100 alert emails a day. The order is always saved, even when the email can't be sent.

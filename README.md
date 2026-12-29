# AVIOR Store

Next.js storefront for Avior in Kharas, Palestine. Catalog images come from the store's [public channel](https://t.me/aviorluxury). Descriptive names identify photos. Check prices with the store before promoting products. Eyewear prices use shekels and standard packaging. Original packaging adds ₪10 per pair. A zero price opens an inquiry.

## Run

Use Node 22 and npm ci, then npm run dev. Run npm run build and npm start to test production.

The public shop works with the bundled catalog in data and public/shop. Checkout prepares a WhatsApp message for the customer to review and send. It does not collect card information, charge a card, reserve stock or record a completed order.

## Administration

Configure ADMIN_USERNAME, a strong unique ADMIN_PASSWORD and a PostgreSQL DATABASE_URL using private deployment environment variables. Keep them out of version control. Rotate any previously committed credentials. The database role must be able to create and update avior_catalog_ils. This separate table stores overrides to the bundled catalog, leaving older tables untouched. When storage is unavailable the shop displays the bundled catalog.

Click the footer wordmark five times to open staff sign-in. The server checks a one-hour signed session on admin pages and write requests. Review order requests directly in the store’s WhatsApp account.
# MakePay Zapier Integration

Zapier Platform app for MakePay payment links, customers, bookkeeping invoices, invoice payment links, and recent MakePay activity triggers.

## What It Includes

- Custom authentication with MakePay partner key ID and key secret
- Action: Create Payment Link
- Action: Create or Update Customer
- Action: Create Bookkeeping Invoice
- Action: Create Invoice Payment Link
- Search: Find Payment Link by UID
- Trigger: New or Updated Payment Link
- Trigger: New Webhook Request

## Development

```bash
npm install
npm test
```

## Authentication Fields

Zapier users provide:

- `keyId`: MakePay partner key ID
- `keySecret`: MakePay partner key secret
- `baseUrl`: optional partner API host, defaulting to `https://www.makecrypto.io`

The integration sends `X-MakeCrypto-Key-Id` and `X-MakeCrypto-Key-Secret` headers to MakePay partner API endpoints.

## Release Path

1. Finish field mapping against the production partner API.
2. Add Zapier sample data for each action and trigger.
3. Run Zapier Platform validation in a connected Zapier developer account.
4. Submit for private review, then public listing review when MakePay is ready.

Maintainer: Ethan Carter (`makepayio`).

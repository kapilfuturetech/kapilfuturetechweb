This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Hostinger

In Hostinger hPanel, create a **Web App** and import the project. Use the **Next.js** preset, Node.js **24.x**, and npm. Set the root directory to the folder containing this project's `package.json` and use `npm run build` as the build command. This uses Webpack, which can build with Next.js's SWC WebAssembly fallback on hosts where the native SWC binary cannot load. The contact form uses a server-side API route, so deploy it as a Node.js web app. [Hostinger deployment guide](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)

In hPanel’s environment variables, set `SITE_URL` to your public HTTPS domain. To save enquiries to MySQL and Google Sheets, set `ENQUIRY_DELIVERY_MODE=both` and configure both destinations below. Use `mysql` for MySQL alone. [Hostinger environment variable guide](https://www.hostinger.com/support/how-to-add-environment-variables-during-node-js-application-deployment/)

### MySQL enquiries

In phpMyAdmin, select the database containing `websiteenquries` and run this once to add the unique submission ID. Existing rows can keep a blank ID.

```sql
ALTER TABLE `websiteenquries`
  ADD COLUMN `enquiry_id` CHAR(36) NULL,
  ADD UNIQUE KEY `websiteenquries_enquiry_id_unique` (`enquiry_id`);
```

In hPanel, set `MYSQL_HOST=127.0.0.1` and `MYSQL_PORT=3306` when the Node.js app and database run on the same Hostinger server. Set `MYSQL_DATABASE`, `MYSQL_USER`, and `MYSQL_PASSWORD` to the database credentials. The database user needs access to the table for duplicate-safe inserts. Save the server environment variables and redeploy the app. [Hostinger Node.js MySQL guide](https://www.hostinger.com/support/connecting-a-hostinger-mysql-database-to-a-node-js-application/)

For local development, use `MYSQL_HOST=127.0.0.1` in `.env.local` if MySQL is running on your computer. To use Hostinger MySQL from your computer, allow your public IP in the database's **External connections** settings and set `MYSQL_HOST` to the hostname shown there. Restart `npm run dev` after changing `.env.local`. [Hostinger remote MySQL guide](https://www.hostinger.com/support/1583546-how-to-set-up-remote-mysql-access-in-hostinger/)

After deployment, submit a test enquiry and check the `websiteenquries` table in phpMyAdmin. In `both` mode, also check the **Website enquiries** tab in Google Sheets. The app writes to MySQL first and confirms success after both writes. An unchanged retry after a temporary failure uses the same submission ID in both destinations. This covers contact, product, and brochure forms.

## Enquiries and Google Sheets

In `both`, `direct`, or `queue` delivery mode, website enquiries are written to the **Website enquiries** tab. The existing Google Form and its response history stay intact. These writes do not fire Google Form submit triggers.

### Set up Google

1. Copy the current [google-enquiries.gs](scripts/google-enquiries.gs) into the existing Apps Script project.
2. Keep the existing Script properties and run `setupEnquiries` if setup has not completed. Set `ENQUIRY_DESTINATION_ENVIRONMENT=production` in Script properties and run `setupEnquiryDelivery`. The execution log prints the delivery tab URL.
3. Deploy the script as a web app that executes as the owner and allows access to **Anyone**. The shared secret authenticates requests. For an existing deployment, use **Manage deployments → Edit → New version** to preserve the `/exec` URL.
4. Set the same `GOOGLE_ENQUIRY_SECRET` and full `GOOGLE_ENQUIRY_URL` on the Next.js server. Quote secrets containing `#` in `.env.local` and escape dollar signs as `\$`.

### Local development

Run `npm ci`, then `npm run dev`. With Google configured, localhost writes directly to the Sheet and confirms success after Google acknowledges the write. To use a file for local testing, leave both Google variables blank or set `ENQUIRY_LOCAL_TEST=1`. The dev-only file mode saves under `.local/enquiries.jsonl` and never calls Google. Run `npm run test:enquiries` to test without hosted credentials.

### Optional Vercel queue delivery

Production on Vercel defaults to Vercel Queues. The endpoint validates each enquiry and returns success after Vercel accepts the durable queue message. The scheduled worker reads those temporary messages and writes them to Google. Vercel OIDC authenticates the queue calls. No database configuration is required. Queue messages can be retained for up to seven days, including failed deliveries. The included per-minute Vercel cron requires Pro or Enterprise. [Vercel Queues](https://vercel.com/docs/queues) · [Vercel cron limits](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing)

| Server variable | Purpose |
| --- | --- |
| `GOOGLE_ENQUIRY_URL` | Google Apps Script web app HTTPS `/exec` URL |
| `GOOGLE_ENQUIRY_SECRET` | Exact value in the script’s properties |
| `ENQUIRY_DELIVERY_MODE` | Optional `direct` or `queue` override. Defaults to direct locally and queue on production Vercel |
| `ENQUIRY_ENVIRONMENT` | `production` or `staging`. Must match the Apps Script setup |
| `ENQUIRY_QUEUE_REGION` | Vercel queue region, defaults to `iad1`. Keep this stable while messages are pending |
| `ENQUIRY_GOOGLE_CONCURRENCY` | Polling consumer-group limit, defaults to 3 and is capped at 10 |
| `CRON_SECRET` | Server-only bearer token sent by Vercel to the worker |

Direct delivery waits for Google and does not buffer a burst of requests. Use queue mode for the 300-request staging test.

The browser reuses the same UUID for unchanged submissions retried after an error. API clients should reuse an `Idempotency-Key` only for an identical payload. Vercel keeps the first publication within its idempotency window. Google searches the delivery tab for that exact UUID under a script lock before appending. If the Sheet write succeeds but its acknowledgement is lost, the retry finds the existing row. Delivery attempts are **at least once within queue retention**, with one visible Sheet row per enquiry ID. Existing rows and IDs must be retained for deduplication.

Temporary failures back off exponentially. Permanent failures or exhausted retries are moved to the environment’s `kft-enquiries-<environment>-failed` topic. The worker log records the enquiry ID, failure code, and failed message ID without contact details. After fixing the cause, make an authenticated `POST /api/internal/enquiry-delivery` with `{"operation":"retry","messageId":"<failed message ID>"}` before expiry. Use the same bearer token as cron.

### Staging burst test

Use a dedicated Vercel staging project with its own Apps Script project and spreadsheet. Set `ENQUIRY_DESTINATION_ENVIRONMENT=staging` in that script, run both setup functions, and set `ENQUIRY_ENVIRONMENT=staging` on Vercel. Deploy to the staging project’s production target so cron runs. Set `STAGING_ENQUIRY_ORIGIN` to the staging HTTPS URL and `STAGING_CRON_SECRET` to the staging cron secret, then run `npm run load:enquiries`.

The test verifies the staging destination before sending 300 concurrent synthetic requests, measures queue acceptance and response latency, and checks the test IDs appear exactly once each in the staging Sheet. The default p95 budget is five seconds and the delivery deadline is 45 minutes. Override these with `STAGING_MAX_P95_MS` and `STAGING_DELIVERY_TIMEOUT_MS`. Test requests stay away from the production Form and Sheet.

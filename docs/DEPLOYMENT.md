# Deployment

The site address is `https://salary.whishpertales.store`. It is set in `src/lib/site.ts` as `url`. The sitemap and canonical links use it.

## 1. Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, select **Add New > Project** and import the repository. Keep the detected Next.js settings.
3. Add the environment variables from section 2 for **Production**.
4. Deploy, then open the `vercel.app` address and check the site.

**Plan:** Vercel allows the free Hobby plan for "personal or non-commercial use" only ([terms, section 4](https://vercel.com/legal/terms)). This is a business site, so use Pro or another host.

### Any other host

You need Node.js 20.9 or later and internet access during the build, because the build downloads the fonts.

```bash
npm ci
npm run build
npm start -- -p 3000
```

Put a reverse proxy in front of it for HTTPS. The proxy must replace the `X-Forwarded-For` header with the visitor's address. The contact form uses that header to limit messages.

## 2. Environment variables

| Name | Value |
|---|---|
| `RESEND_API_KEY` | API key from Resend. Sending access is enough |
| `CONTACT_FROM_EMAIL` | Sender on the verified domain, for example `SalarySaathi <website@salary.whishpertales.store>` |
| `CONTACT_TO_EMAIL` | Inbox that receives the messages |

All three are secret server values. Do not add `NEXT_PUBLIC_` to the names. Do not set `RESEND_API_URL` in production: it is for tests.

After you change a variable in Vercel, deploy again. The old deployment keeps the old values.

## 3. DNS and HTTPS

1. In Vercel, open **Settings > Domains** and add `salary.whishpertales.store`.
2. Vercel shows a `CNAME` value that is unique to the project.
3. At the DNS provider of `whishpertales.store`, add this record:

   | Type | Name | Value |
   |---|---|---|
   | `CNAME` | `salary` | the value that Vercel shows |

4. Remove any other `A`, `AAAA` or `CNAME` record for `salary`. Do not change the nameservers or the records of the main domain.
5. Wait until Vercel shows the domain as valid. Vercel then creates and renews the HTTPS certificate.

The site sends a `Strict-Transport-Security` header for two years. After the first visit, browsers open this address with HTTPS only.

### On another host

1. At the DNS provider, add an `A` record for `salary` with the IP address of the server. If the host gives you a name, add a `CNAME` record instead.
2. Get a certificate for `salary.whishpertales.store` on the reverse proxy, and turn on automatic renewal. Many managed hosts do this for you.
3. Redirect `http://` to `https://`.

Source: [Vercel, add a domain](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## 4. Email with Resend

1. In Resend, open **Domains > Add Domain** and add `salary.whishpertales.store`. You can use another subdomain if you prefer.
2. Open the **Records** tab. Copy each record to the DNS provider exactly as shown. The type can be `TXT`, `MX` or `CNAME`. If the provider has a proxy option, turn it off for these records.
3. Wait for the **Verified** status. Resend says it often takes 15 minutes and can take 72 hours.
4. Add a DMARC record, as Resend describes.
5. Create an API key with sending access. Set the three variables and deploy again.
6. Send a test message from the live contact page. Check that it arrives and that **Reply** goes to the sender.

The Resend records use names below `salary`, such as `send.salary`. They do not replace the website `CNAME`. If the DNS provider reports a conflict, verify a different subdomain, such as `mail.whishpertales.store`, and use it in `CONTACT_FROM_EMAIL`.

Source: [Resend, add a domain](https://resend.com/docs/add-a-domain).

## 5. Checks before launch

Facts in `src/lib/site.ts`. Only the owner can supply them:

- [ ] `legalName`: the name on the PAN or bank account. While it is `null`, the policies show "SalarySaathi".
- [ ] `playStoreUrl`: the Google Play link. While it is `null`, the main button opens the request form.
- [ ] `paidPlansOnSale`: keep `false` until live payments pass every check in [RAZORPAY_ONBOARDING.md](RAZORPAY_ONBOARDING.md).
- [ ] `email`, `phone` and `address` are correct, and someone reads the inbox.
- [ ] `policiesUpdated` is the date of the last policy change.

Content:

- [ ] The owner has read the privacy, terms, refunds, delivery and delete-data pages. Ask a lawyer to review them.
- [ ] Prices in `src/lib/plans.ts` match the app.

Technical:

- [ ] `npm run lint`, `npm run test:unit`, `npm run build` and `npm run test:e2e` pass.
- [ ] On the live address: the home page, `/robots.txt` and `/sitemap.xml` open over HTTPS.
- [ ] `http://salary.whishpertales.store` redirects to HTTPS.
- [ ] The live contact form delivers a message.
- [ ] The site works on a real Android phone.

## 6. Rollback

On Vercel:

1. Open the project and select **Instant Rollback** on the production deployment.
2. Select the last good deployment and confirm. Hobby can go back one deployment. Pro can go back further.
3. Fix the problem in Git, then deploy and **promote** the new deployment.

After a rollback, new pushes do not go live until you promote a deployment. A rollback also brings back the environment variables of that older build. Source: [Vercel, Instant Rollback](https://vercel.com/docs/instant-rollback).

On another host, check out the last good commit, then run `npm ci`, `npm run build` and restart.

The website has no database, so a rollback loses no data.

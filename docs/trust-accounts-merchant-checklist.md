# CoreTechSolution trust accounts and merchant alignment checklist

Status: checklist only. Do not create accounts, change merchant profiles, or submit verification without the user's explicit approval for that account.

## Identity to use everywhere

- Name: CoreTechSolution Ltd
- Website: https://coretechsolution.site
- Email to verify and monitor: hello@coretechsolution.site
- Phone currently shown: +44 7828 704078
- Address currently shown: 82a James Carter Road, Mildenhall, Suffolk IP28 7DE, United Kingdom
- Services: web development, custom software, AI and business automation, maintenance and support
- Policy links: refund, cancellation, service delivery, privacy, terms, cookie and company information pages on coretechsolution.site

Before launch, confirm the exact Companies House legal name, company number, registered office publication, VAT status, monitored mailbox and whether the phone is answered or monitored for business enquiries. Do not publish a company number until confirmed.

## Create or verify, with user approval

1. Google Search Console
   - Create Domain property for coretechsolution.site.
   - Verify by DNS TXT at the DNS host. This covers www and non-www.
   - Confirm canonical host redirect: choose https://coretechsolution.site as canonical and redirect www to it, or reverse consistently in code, sitemap and merchant profiles.
   - Submit https://coretechsolution.site/sitemap.xml after launch.
   - Request indexing for home, services, pricing, contact, company information and policy pages within quota.

2. Google Analytics 4
   - Create a separate CoreTechSolution GA4 property. Do not reuse the TechCore Studio measurement ID.
   - Set NEXT_PUBLIC_GA_MEASUREMENT_ID in hosting environment variables.
   - Verify realtime traffic, enquiry conversion event plan and internal traffic handling.

3. Google Business Profile
   - Create only if the LTD is eligible and genuinely serves customers from the listed address or defined service area.
   - Do not create a fake shopfront, use a virtual address as a walk-in office, or add reviews that are not genuine.
   - If eligible, match name, website, phone, category and service area exactly.

4. Trustpilot or equivalent review profile
   - Claim/create only with user approval and the correct business domain email.
   - Invite only genuine customers. Never buy, invent or incentivise misleading reviews.
   - Link from the website only after the profile is live and accurate.

5. Semrush
   - Create/verify a project for coretechsolution.site after launch.
   - Connect Search Console and GA4 for the CoreTechSolution property only.
   - Track brand, service and UK/US buyer-intent keywords separately from DezignLoop and TechCore Studio.
   - Run site audit after deployment; fix canonical, sitemap, robots, broken links and metadata issues.

6. Domain email and authentication
   - Create and monitor hello@coretechsolution.site before advertising it.
   - Configure SPF, DKIM and DMARC.
   - Configure contact delivery through CONTACT_WEBHOOK_URL or Resend environment variables and test a real enquiry end to end.
   - Use the same support email on invoices and merchant profiles.

## Stripe alignment

- Legal business name matches Companies House and bank account.
- Public business name and statement descriptor are recognisable as CoreTechSolution.
- Website URL is https://coretechsolution.site.
- Support email and phone match the website and are monitored.
- Business description matches the services on the website.
- Refund, cancellation, delivery and terms links are available to customers.
- Invoice branding uses CoreTechSolution Ltd, the same logo/name, support email and policy links.
- Do not integrate or change Stripe until the user confirms the account is mature and gives explicit go-ahead.

## PayPal alignment

- Business name, website, support email and phone match the LTD website.
- Business category matches software and digital services.
- Customer service, refund and delivery information matches published policies.
- Test only with user approval; do not create duplicate accounts.

## Tide alignment

- Legal name, trading name, registered address, website, email and phone match Companies House, the website and merchant profiles.
- Business activity description matches web/software/automation services.
- Keep company documents, director ID and proof of address ready for verification, but never send them through chat.
- Do not open or change the account without the account holder completing bank verification.

## Launch gates

- Build passes.
- Contact form delivery is configured and a test enquiry is received.
- Canonical host, sitemap, robots, schema and Open Graph use coretechsolution.site only.
- No copied TechCore Studio claims, testimonials, logos, analytics or contact details remain.
- Company number and mailbox ownership are confirmed before merchant submission.
- User approves preview before push, merge and deployment.

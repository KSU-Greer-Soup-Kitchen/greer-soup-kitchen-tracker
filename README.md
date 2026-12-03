# Greer Soup Kitchen Tracker

Volunteer, donor, and assistance tracking for **Daily Bread Ministries / Greer Soup Kitchen** in Greer, South Carolina.

The system gives the ministry one place to collect volunteer sign-ups, donor information, online gifts, and requests for help, and gives staff a secure site to manage those records and run reports.

**Live site:** https://velvety-croquembouche-ca89d4.netlify.app
**Staff login:** add `/staff/login` to the end of the site address

---

## For Daily Bread Ministries: Start Here

Everything ministry staff need is in the **[Handoff and Staff Guide](docs/handoff-and-staff-guide.pdf)**. It covers:

- Taking ownership of the accounts that run the system
- Using the staff site (volunteers, donors, gifts, help requests, current needs, reports)
- Adding and removing staff logins
- Changing who receives each form by email
- Managing weekend group dates
- Connecting live PayPal donations
- Setting up form emails
- Making QR codes and tracking website traffic
- Troubleshooting common problems

You do not need to use this repository or write any code to run the site day to day. The rest of this README is for developers who make changes to the website in the future.

---

## Features

### Public site

- **Volunteer sign-up.** Volunteers choose STEP, Weekday Soup Kitchen, or Soup Kitchen Weekend Group. Weekend groups book one open Saturday or Sunday, and each date can only be booked by one group.
- **Donor form and online giving** through PayPal (PayPal account, Venmo, or card).
- **Get Help form** for people requesting assistance. The type of help decides who receives the request.
- **Contact form**, so the ministry's email address never appears on the public site.
- **Current Needs list** of in-kind items for the Soup Kitchen and STEP, maintained by staff.

### Staff site (login required)

- Dashboard with this month's totals and recent activity
- Volunteers and logged volunteer hours
- Donors and gifts, including manual entry for cash and check gifts
- Help requests with status tracking (New, Contacted, Closed)
- One record per person, linking every form and gift by email address
- Current Needs list management
- Reports on donations, volunteer hours, and donor age groups, with CSV export
- One message to all active volunteers, opened in the staff member's email with everyone on BCC

### Behind the scenes

- PayPal gifts are recorded as soon as the payment completes, including the payment method. The PayPal webhook records them again as a backup, and each gift is only ever stored once.
- Each form can be emailed to the person responsible for it. Recipient addresses are stored only in the database, never in the code or on the public site.

---

## Project History

Built for SWE 4713 (Application Domain) at Kennesaw State University, Fall 2026.

| Milestone | Date | Delivered |
|---|---|---|
| Milestone 1 | Oct 11, 2026 | Interactive Figma prototype, reviewed and approved by the client |
| Milestone 2 | Nov 1, 2026 | Working system deployed, including the client's Milestone 1 feedback |
| Milestone 3 | Nov 22, 2026 | Current Needs list, form email routing, contact form, required donor mailing address, website redesign mockup |
| Final | Dec 2026 | Handoff guide, live PayPal connection, and transfer of all accounts to the ministry |

---

## Tech Stack

| Area | Technology |
|---|---|
| Web app | Next.js (React, TypeScript) |
| Hosting | Netlify |
| Database and staff login | Supabase (PostgreSQL, Supabase Auth) |
| Online donations | PayPal Orders API and webhooks |
| Email | Resend |
| Testing | Vitest |

---

## Repository Structure

```
├── docs/                      Handoff and Staff Guide
└── web/                       The website
    ├── app/                   Pages and API routes (public site and staff site)
    ├── lib/                   Shared logic: forms, PayPal, database, email, reports
    ├── public/                Static files (logo)
    ├── supabase/migrations/   Database setup, run in order
    └── .env.example           List of required settings (no real values)
```

---

## For Developers

The ministry's site is already deployed and configured. These steps are only needed to run the project on your own computer or to make changes.

### Requirements

- Node.js 22 or newer
- Access to the ministry's Supabase project, or your own Supabase project for testing

### Running locally

```bash
cd web
cp .env.example .env.local   # then fill in the values
npm install
npm run dev                  # http://localhost:3000
```

### Settings

| Variable | Required | Purpose |
|---|---|---|
| `SUPABASE_URL` | Yes | Supabase project URL |
| `SUPABASE_SECRET_KEY` | Yes | Supabase server key (server only, never exposed to the browser) |
| `PAYPAL_CLIENT_ID` | Yes | PayPal app Client ID |
| `PAYPAL_CLIENT_SECRET` | Yes | PayPal app Secret |
| `PAYPAL_ENV` | No | `sandbox` (default) or `live` |
| `PAYPAL_WEBHOOK_ID` | No | Enables the backup webhook |
| `RESEND_API_KEY` | No | Turns on form emails |
| `RESEND_FROM` | No | Sending address on a verified domain |

On Netlify, these are set under **Site configuration → Environment variables**. Changes take effect after a redeploy.

### Database changes

The files in `web/supabase/migrations/` are run in order in the Supabase SQL Editor. All existing migrations have already been run on the live database.

- **Never edit a migration that has already been run.** To change the database, add a new file with the next number and run only that file.
- Run a new migration **before** deploying code that depends on it.

### Tests and builds

```bash
npm test         # unit tests
npm run build    # production build (what Netlify runs)
```

### Deploying

Netlify deploys automatically from the `main` branch, with `web` as the base directory. Pushing to `main` updates the live site.

---

## Security

- Never commit passwords, API keys, or private email addresses to this repository. It is public.
- All secrets live in Netlify's environment variables. Form recipient addresses live in the Supabase `form_recipients` table.
- Database tables use row-level security. Only the server, using the secret key, can read or write records.
- Staff accounts are created only in Supabase. Public sign-ups are turned off.

---

## Credits

Built by the Greer Soup Kitchen team, SWE 4713, Kennesaw State University (Fall 2026):

**Zach Vaughn** (team lead), **Debora Sanchez**, **Joe Knight**, **Lydia Amrouche**, **Olakay Ladapo**, and **Tristan Prater**

Thank you to Daily Bread Ministries / Greer Soup Kitchen for their partnership and feedback throughout the project, and to our professor for his guidance.

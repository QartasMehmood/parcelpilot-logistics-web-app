# ParcelPilot

**Local delivery, made clear.** ParcelPilot is a responsive logistics app concept for independent shops and neighborhood sellers. It makes local shipping easier to book, gives a price before checkout, and provides a simple tracking link customers can understand.

## Product vision and unique selling point

Large carriers are designed for broad networks and high-volume shipping. ParcelPilot focuses on smaller shops sending nearby orders: a short booking flow, transparent neighborhood rates, a choice between next-day and same-day express service, and a customer-ready tracking page. The demo’s service area is Brooklyn, Manhattan, and Queens.

## Features

- Customer registration, sign-in, sign-out, and remembered sign-in.
- Separate customer and admin demo roles with public, private, and role-protected routes.
- Shipment booking with sender, recipient, pickup and destination, parcel category, weight, speed, and courier note.
- A live estimate based on parcel weight, category, and standard or express delivery.
- Generated tracking IDs in the `PP-XXXXXX` format.
- Customer dashboard with summary cards, shipment search, status filters, public tracking links, and cancellation while pending.
- Public parcel lookup with a progress timeline and no exposed contact details.
- Admin dispatch board with summary metrics, search, status updates, tracking notes, and record deletion.
- Shipment and demo account persistence in browser local storage.
- Responsive layout for phones, tablets, and desktop.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Customer | `customer@parcelpilot.demo` | `pilot123` |
| Admin | `admin@parcelpilot.demo` | `pilotadmin` |

Use the demo account buttons on the sign-in page to fill the credentials. New customer registrations are stored in the current browser.

## Run locally

1. Install Node.js (version 20 or newer is recommended).
2. Open a terminal in this folder.
3. Install packages:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal.

To create a production build, run `npm run build`. To view that build locally, run `npm run preview`.

## Price calculation

The demo quote is calculated in `src/utils/pricing.js`:

- Base delivery: `$4.50`
- Weight: `$1.80` for every kilogram above the first `0.5 kg`
- Express handling: `$6.00`
- Parcel care add-on: Document `$0`, Parcel `$2.50`, Fragile `$5.00`, Food & perishables `$3.50`

This is sample pricing for the project’s Brooklyn-area product concept, not a live carrier quote.

## State and persistence

`AuthContext` and `ShipmentContext` each use React Context with `useReducer`. Reducer actions are kept beside their state providers. `src/utils/storage.js` reads and writes the app’s demo data to local storage. The assignment uses the local-storage option, so records stay in the same browser and are not shared across devices.

The demo authentication is client-side UI behavior for an educational project. It is not a production identity or access-control service; real customer data and real deliveries would need a server and trusted authentication.

## Main routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Product landing page and quick tracking search |
| `/track` | Public | Search for a tracking ID |
| `/track/:trackingId` | Public | Shipment status and timeline |
| `/login`, `/register` | Signed out | Demo sign-in and customer registration |
| `/dashboard` | Signed in | Customer shipment dashboard |
| `/dashboard/new` | Signed in | Book a shipment |
| `/admin` | Admin only | Dispatch and shipment status management |

## Project structure

```text
src/
├── components/
│   ├── layout/       # Marketing header and authenticated app shell
│   ├── routes/       # Public and private route guards
│   └── ui/           # Brand, badges, shipment list, tracking timeline
├── context/          # AuthContext and ShipmentContext reducers
├── pages/            # Home, auth, dashboard, booking, tracking, admin
├── utils/            # Price calculation, ID generation, storage helpers
├── App.jsx
├── index.css
└── main.jsx
```

## Deployment

Deploy the repository with Vercel or Netlify using the default Vite settings: build command `npm run build`, output folder `dist`. The app uses browser history routing; configure the host to serve `index.html` for application routes so direct visits such as `/track/PP-K7M4Q2` work.

## Screenshots

Capture a desktop view of the dashboard and a mobile view of the landing page after running the app. Add them to a `screenshots/` folder and link them here before final submission.

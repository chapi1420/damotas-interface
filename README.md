# Damotas Dental: Clinic Website & Online Booking

Website and patient booking flow for **Damotas Speciality Dental Clinic**, a specialist dental clinic in Sengatera, Addis Ababa (est. 2010). Built with **Next.js, TypeScript and Tailwind CSS** and exported as a static site.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Clinic home: treatments with starting fees, facility photos, dentists, common fees, corporate plans, hours, map and contacts. The top bar shows live open/closed status in Addis Ababa time. |
| `/prices/` | The clinic's full price list (95 items, ETB) with search and category filters. |
| `/booking/` | Four-step booking: treatment → dentist → date & time → details, with a confirmation, reference number and `.ics` calendar download. |

## Booking flow

- **Treatment:** 10 visit types with starting fee and duration. Deep links work, e.g. `/booking/?service=implant` or `/booking/?dentist=yosef`.
- **Dentist:** only dentists who handle that treatment are shown, plus *first available*, which merges their calendars and assigns whoever is free.
- **Date & time:** next 14 days from real opening hours (Mon–Fri 08:00–17:30, Sat 08:00–14:30, Sun closed), 30-minute slots that end before closing, past times disabled using Africa/Addis_Ababa time.
- **Details:** name and Ethiopian mobile number (`09…`, `07…` or `+251…`), validated inline.
- Sticky summary on desktop, bottom action bar on mobile.

> **Prototype:** there is no backend yet. Slot occupancy is simulated deterministically, and requests are saved to `localStorage` only. The UI says so.

## Data

All clinic facts live in [`src/lib/clinic.ts`](src/lib/clinic.ts) (contacts, hours, dentists, price list, partners), and scheduling logic is in [`src/lib/schedule.ts`](src/lib/schedule.ts). Photos in `public/images` are of the clinic itself.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export to ./out
```

Set `NEXT_PUBLIC_BASE_PATH=/damotas-interface` when building for a GitHub Pages project site. The workflow in `.github/workflows/pages.yml` does this.

## Next steps

- API for real availability and booking (front-desk dashboard)
- SMS / Telegram confirmations and reminders
- Amharic interface
- Corporate-plan patient lookup (insurer / employer)

Design notes from the first iteration are in [BOOKING_FLOW_REDESIGN.md](BOOKING_FLOW_REDESIGN.md).

## Author

Nahom Temesgen Nadew · [GitHub](https://github.com/chapi1420) · [LinkedIn](https://www.linkedin.com/in/nahom-temesgen-nadew-8b504534b)

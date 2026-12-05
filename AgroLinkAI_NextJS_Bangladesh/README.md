# AgroLink AI — Bangladesh-focused Next.js Round 1 Frontend
**Team:** AgroNex  
**Competition:** Aethermind 2026  
**Project:** Smart Farming, Crop Intelligence & Fair Market Connection Platform

## Bangladesh localization
- Target users and market: farmers, buyers and agricultural traders in Bangladesh
- Currency: Bangladeshi Taka (BDT / ৳) only; no USD or dollar pricing
- Locations: Bangladeshi districts
- Seasons: Rabi, Kharif-1 and Kharif-2
- Local measurement terms: kg and maund (মণ); land references may include bigha and acre
- Crop examples are focused on crops grown and traded in Bangladesh

All prices currently shown are clearly illustrative demo values, not verified live market rates. The production version should show the market name, collection date and source for every live price.

## Technology
- Next.js 14 (App Router)
- JavaScript / React
- Custom responsive CSS
- No PHP
- No backend, database, API integration, or AI/ML implementation

## Run locally
Requirements: Node.js 18.17+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To test a production build:

```bash
npm run build
npm start
```

## Included frontend flows
1. Farmer dashboard
2. Seasonal crop recommendation form (illustrative rule-based sample suggestions only)
3. Farmer-buyer marketplace with sample listings, search and category filter
4. Crop-health image selection and local preview only (no disease detection)
5. Deal tracking with illustrative transaction milestones

## Important competition compliance
The Aethermind 2026 rulebook states that the Round 1 public GitHub repository may contain only the static frontend mockup and documentation before **December 11, 2026 at 12:00 PM**. Backend logic, database schemas, API integrations and AI/ML implementation are strictly prohibited before that time. The 10-day build phase runs December 11–20, 2026.

This repository is intentionally frontend-only. Do not add server actions, API routes, authentication, database schema, model files, or external API integrations before the permitted build window. Create the public GitHub repository on or after November 25, 2026, and deploy the frontend publicly (e.g. Vercel).

## Demo data and limitations
Market prices, buyer requests, quantities and deal records are illustrative sample data, not verified live data. Crop suggestions are examples and must not be treated as location-specific agronomic advice. The crop image page only previews the selected file locally in the browser; it does not upload or classify images. No real buyer contact or transaction is created.

## AI / third-party disclosure
- ChatGPT was used to help draft and structure the frontend code.
- Google Fonts is used for typography.
- No external AI API is connected.
- No third-party backend service is connected.

## Product direction
AgroLink AI combines:
- Seasonal crop recommendations using district, season, land and water inputs
- AI-based crop disease screening (to be implemented during the authorized build phase)
- Market price comparison with source and update-date transparency
- Farmer-buyer marketplace
- Consent-based transaction records showing agreed prices and declared intermediary / commission details

The platform records declared fees and verified transaction steps. It does not secretly track people or label a broker dishonest without evidence.

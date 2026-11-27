# Mini Shop — Full-Stack E-commerce Demo

A publishable React + Vite storefront with an Express/Node backend, product catalog, cart, checkout, and order creation.

## Structure

- `client/` — React + Vite frontend
- `server/` — Express API and product data
- Deploy the frontend to Vercel and the API to Render, Railway, or Fly.io.

## Local development

1. Install dependencies:

```sh
cd server
npm install

cd ../client
npm install
```

2. Start the API:

```sh
cd ../server
npm run dev
```

3. In a second terminal, start the frontend:

```sh
cd client
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## Deploying

### 1. Deploy the API

Push this folder to GitHub, then create a Render Web Service or Railway service using:

- Build command: `npm install`
- Start command: `npm start`
- Root directory: `server`

After deployment, copy the API URL, for example:

```text
https://your-api.onrender.com
```

### 2. Deploy the frontend

Import this repository into Vercel. The root `vercel.json` configures `client` and `server` as separate Vercel services:

- `/api/*` routes to the Express service
- All other paths route to the Vite service
- Both services deploy under one Vercel project and domain

No `VITE_API_URL` is required for deployed same-origin API requests.

## Portfolio write-up

**Mini Shop** — A full-stack e-commerce storefront built with React, Vite, CSS, Node.js, and Express. It includes product browsing, category filtering, search, sorting, product details, cart persistence, and a checkout flow that creates orders through a REST API.

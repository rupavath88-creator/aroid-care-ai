# AROID CARE AI

A responsive installable web app prototype for iPad, Android and desktop. It includes a premium plant dashboard, simulated demo readings, history, an AI chat interface, and an optional Cloudflare Worker backend for ESP32 readings and Gemini-powered advice.

## Run locally
1. Install Node.js.
2. In this folder run `npm install`
3. Run `npm run dev`
4. Open the local address shown by Vite.

## Free deployment outline
- Deploy the frontend to Cloudflare Pages (or GitHub Pages).
- Deploy `worker/` as a Cloudflare Worker using Wrangler.
- Create a Gemini API key in Google AI Studio. Store it as a Worker secret named `GEMINI_API_KEY`; never put it in frontend code.
- Set the frontend Device settings API URL to the Worker URL.

Free tiers, quotas and availability can change. Gemini usage is subject to model-specific rate limits and terms. The dashboard itself works in demo mode without an API key.

## ESP32-C3 data
POST JSON to `WORKER_URL/api/readings`:
`{"temperature":26.4,"humidity":64,"soil":58}`

The soil percentage must be calibrated for your exact capacitive sensor and potting mix. Do not treat the demo values as actual plant measurements.

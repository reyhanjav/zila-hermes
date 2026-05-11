---
name: browser-data-extraction
title: Browser-based Data Extraction
description: Extract structured data from JavaScript-heavy websites using the browser tool. Covers dynamic sites where curl/APIs fail due to auth, SSR, or bot detection.
trigger:
  - User asks to scrape search or extract data from a website that renders with JavaScript
  - APIs return auth errors empty responses or CAPTCHAs
  - Need flight prices hotel rates or other real-time data from consumer platforms
  - curl/requests return HTML shells without data
  - User asks to find cheapest flights compare prices or search hotels
  - User says list flights or find cheapest option
pitfalls:
  - Do NOT try to call internal APIs (Traveloka Skyscanner etc.) without session cookies — they reject unauthenticated requests
  - DuckDuckGo and some search engines may fail with SSL handshake errors in this environment
  - Google search directly often returns 429/CAPTCHA; use Google Flights/Travel/Hotels subdomains instead
  - Browser snapshots truncate after ~140 lines; use full snapshot or scroll for complete data
  - UI refs change between snapshots; re-snapshot after each interaction
related_skills: []
---

# Browser-based Data Extraction

## When to Use

Use this skill when:
- The user wants structured data (prices, schedules, listings) from a consumer website
- Direct API calls fail with auth errors or return empty JS shells
- The target site is Google Flights, Google Hotels, Skyscanner frontend, or similar JS-rendered pages

## Prerequisites

1. Ensure Chrome is installed for the browser tool:
   ```
   agent-browser install
   ```
   This downloads Chrome to `~/.agent-browser/browsers/`. Required on first use or after cleanup.

## Workflow

### 1. Navigate to the Target Page

Use the browser tool with a direct URL. For Google Flights, construct a search URL:
```
https://www.google.com/travel/flights?q=Flights%20from%20ORIGIN%20to%20DEST%20on%20YYYY-MM-DD
```

Or use the structured search URL with encoded parameters.

### 2. Adjust Search Parameters via UI

Google Flights specific interactions (pattern applies to similar UIs):
- **Change ticket type**: Click the trip-type combobox, select "One way"
- **Sort by price**: Click sort button → select "Price" from dropdown
- **Switch tabs**: Click "Cheapest" tab to ensure price-optimized results

After each click, take a fresh snapshot — refs regenerate.

### 3. Extract Data

Data appears in accessible DOM list items. Read the snapshot text carefully:
- Flight info is in `listitem` elements with `link` children
- Price, airline, times, duration, and stops are all in the link text
- Format: `From [PRICE] [CURRENCY]. [stops] flight with [AIRLINE]. Operated by [OPERATOR]. Leaves [ORIGIN] at [TIME] ... arrives at [DEST] at [TIME]. Total duration [DURATION].`

Parse this structured text directly from the snapshot. No need for console JS injection unless data is hidden.

### 4. Compile Results

Present in a clean table:
| Time | Airline | Duration | Price |

Highlight the cheapest option explicitly.

## Platform-Specific Notes

### Google Flights
- **Cheapest one-way prices** typically from Lion/Super Air Jet, Citilink on Indonesian domestic routes
- Prices include taxes + fees; note "baggage extra" disclaimer
- "Unknown emissions" = airline didn't provide carbon data, not a data error

### What Didn't Work (Pitfalls Log)
- Traveloka API: returns `Unauthorized: named cookie not present`
- Skyscanner: returns React shell, data only loads after JS execution (browser needed)
- DuckDuckGo: SSL handshake failure in this Python environment
- Google web search: 429 Too Many Requests / CAPTCHA

## Reference

See `references/google-flights-dom-pattern.md` for the exact DOM structure and ref patterns observed in Google Flights sessions.
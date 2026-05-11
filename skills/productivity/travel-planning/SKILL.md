---
name: travel-planning
description: "Plan vacations, search flights, build itineraries, and estimate travel costs for families, couples, or solo trips."
version: 1.0.0
author: Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [travel, flights, itinerary, vacation, family-travel, cost-breakdown]
    related_skills: []
---

# Travel Planning

Plan vacations, search flights, build itineraries, and estimate travel costs for families, couples, or solo trips.

## Trigger

Load this skill when the user asks for:
- Flight search, cheapest options, route comparison
- Vacation itinerary for a city/country/region
- Travel cost breakdown or budget estimation
- Family travel with babies/children
- Hotel recommendations near attractions

## Workflow

### 1. Gather Requirements

Always confirm before searching:
- **Dates** (departure, return, flexibility)
- **Travelers** (adults, children ages, infants on lap vs seat)
- **Origin city**
- **Destination** (specific city, or "cheapest in region")
- **Class preference** (economy default)
- **Trip style** (packed sightseeing vs relaxed, baby-friendly, etc.)

### 2. Search Flights via Browser Automation

Google Flights gives the most reliable real-time prices. Use browser automation:

```
browser_navigate -> https://www.google.com/travel/flights?q=Flights%20from%20{origin}%20to%20{dest}%20on%20{depart}%20through%20{return}
```

**Critical steps:**
1. Open Google Flights URL with encoded query
2. Click passenger selector. Add adults, children, infants as needed.
3. If destination is flexible, search multiple cities sequentially and compare.
4. Click "Cheapest" tab, then sort dropdown → "Price" to see lowest first.
5. Scroll through results. Extract price, airline, times, duration, stops.
6. For infants: Google Flights prices shown are "per adult" until passenger count is adjusted. After adding infant, total recalculates. Infant under 2 typically ~10% of adult fare, no seat.

**Browser setup pitfall:** If `browser_navigate` fails with "Chrome not found", install it first:
```bash
agent-browser install
```

### 3. Build Itinerary

Structure by days. Keep it realistic:
- **Morning** → 1 major attraction
- **Afternoon** → 1 attraction + lunch
- **Evening** → Dinner area, walk, or early rest

For **baby/toddler travel**:
- Limit to 2 activities/day max
- Prioritize stroller-friendly paths (parks, pedestrian streets, zoos)
- Schedule nap time at hotel
- Include indoor backup options (museums, malls) for bad weather
- **Split stays for theme parks.** Book 2-3 nights at a park-adjacent hotel (shuttle/Metro access) and the remainder in the city center. Reduces daily commute stress with a baby and gives recovery days between high-stimulation park visits.
- Note breastfeeding/nursing room availability if relevant

For **budget trips**:
- Mix free attractions (parks, temples, markets) with 1-2 paid highlights
- Use public transport over taxis where stroller-friendly

### 4. Cost Breakdown Template

Always present in a table. Categories:

| Item | Cost |
|---|---|
| Flights (all pax, taxes in) | XXX |
| Visas | XXX |
| Hotel (per night × nights) | XXX |
| Food (daily estimate × days) | XXX |
| Local transport | XXX |
| Attractions/tickets | XXX |
| Travel insurance | XXX |
| Misc (SIM, diapers, buffer) | XXX |
| **Total** | **XXX** |

**Notes to include:**
- Infant fare rules (under 2 = ~10%, no seat)
- Visa requirements for passport held
- Stroller access notes for subway-heavy cities
- Booking advice (advance tickets, Tuesday/Wednesday departures cheaper)

## Pitfalls

- **Google Flights shows per-adult price initially.** Always adjust passenger count before recording "cheapest" price. The total can jump significantly with infants.
- **Nonstop vs 1-stop with baby.** A 5-hour nonstop often beats an 11-hour 1-stop. Price isn't the only metric for family trips — total travel time and layover stress matter more.
- **Infant visas.** Babies need passports and visas too. Don't assume infant = exempt from visa fees.
- **Metro elevators.** Many Asian metro systems have limited elevator access. Research stroller-friendliness or plan taxi/DiDi for cities with old infrastructure.
- **Formula/diapers.** Local brands differ. Pack enough for 2-3 days, then buy local if needed. Bring familiar formula to avoid upset stomachs.
- **Browser automation can get CAPTCHA'd.** If Google returns 429, switch to searching airline sites directly (e.g., Traveloka, Skyscanner) or use DuckDuckGo results as fallback.
- **Google Flights only shows schedules ~11 months out.** Airlines release schedules roughly 11 months in advance. Searching dates beyond that window returns empty results. For dates >11 months away, check back when schedules open (typically same month the prior year).
- **Google Hotels may return zero results for specific queries.** If "family hotel near X" fails, pivot to Booking.com, Agoda, or manual knowledge of hotel clusters near the target.

## References

- `references/family-travel-checklist.md` — baby/toddler packing and logistics
- `references/flight-search-notes.md` — provider quirks and multi-city comparison examples
- `references/china-family-travel.md` — China-specific routes, visas, Disney logistics, and baby-friendly city assessments

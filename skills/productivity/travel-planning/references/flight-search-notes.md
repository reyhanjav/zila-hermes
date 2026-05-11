# Flight Search Notes & Provider Quirks

## Google Flights via Browser Automation

### URL Pattern
```
https://www.google.com/travel/flights?q=Flights%20from%20{ORIGIN}%20to%20{DEST}%20on%20{DEPART}%20through%20{RETURN}
```
- Origin/dest: city name (e.g., Jakarta, Beijing)
- Dates: YYYY-MM-DD

### Setting Passengers
1. Click passenger count button
2. Click "Add adult" / "Add infant on lap" as needed
3. Click "Done"
4. Page reloads with recalculated totals

### Sorting by Price
1. Click "Cheapest" tab
2. Click "Sorted by top flights" dropdown
3. Select "Price"
4. Results now ordered lowest to highest

### Reading Results from Snapshot
Look for links like:
```
From 1542400 Indonesian rupiahs. Nonstop flight with Lion. Leaves ... at 3:00 PM ... arrives ... at 4:45 PM. Total duration 1 hr 45 min.
```

Extract:
- Price (total for all configured passengers after passenger adjustment)
- Airline
- Departure/arrival times
- Duration
- Stops / layover details

### Pitfalls
- **"No results returned" alert with results visible:** This is a Google Flights accessibility quirk. The results list below still populates correctly. Ignore the alert and read the list items.
- **Price shown before passenger adjustment is per adult.** Always adjust passenger count before recording the final price.
- **Infant on lap:** Google Flights adds infant cost to total automatically once passenger dialog is updated.
- **Schedule release window:** Airlines typically release schedules ~11 months in advance. Searching dates beyond that (e.g., April 2027 in May 2026) returns empty results. Check back when the window opens.

## Multi-City Comparison Workflow

When the user says "cheapest to China" without specifying city:
1. Search Beijing first (2 adults + infant)
2. Note cheapest total
3. Change destination to Shanghai, wait for reload
4. Note cheapest total
5. Change destination to Guangzhou, wait for reload
6. Note cheapest total
7. Compare and recommend

Typical JKT → China prices (May 2026, 2 adults + infant, economy):
- Guangzhou (CAN): IDR ~16M (nonstop TransNusa, 5h20m)
- Beijing (PEK/PKX): IDR ~16.8M (1 stop XiamenAir, 11h)
- Shanghai (PVG): IDR ~19.4M (1 stop AirAsia, 13h)

Nonstop with baby usually wins despite slightly higher price.

## Alternatives if Google Flights Blocks
- Traveloka API: requires auth cookies (hard to scrape)
- Skyscanner: static HTML, no prices in initial load
- DuckDuckGo / Bing: SSL or rate-limit issues common
- Best fallback: airline sites directly (AirAsia, Garuda, etc.)

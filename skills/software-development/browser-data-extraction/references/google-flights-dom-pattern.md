# Google Flights DOM Pattern Reference

Session: 2026-05-11, JKT → PDG, 14 May 2026

## URL Pattern

Direct search via query param (spaces = %20):
```
https://www.google.com/travel/flights?q=Flights%20from%20Jakarta%20to%20Padang%20on%202026-05-14
```

Or use the structured flights/search URL with encoded tfs parameter.

## Initial Page Structure

After navigation, the snapshot shows:
- `combobox "Change ticket type. Round trip"` — change to "One way" first
- `textbox "Departure"` with current date
- `textbox "Return"` — disappears after switching to one-way
- `tablist` with tabs "Best" and "Cheapest"
- `list` of `listitem[level="1"]` flight results

## Key UI Interactions

### 1. Switch to One Way
```
combobox "Change ticket type. Round trip" [expanded=false, ref=e49]: Round trip
  → click ref=e49
  → listbox appears with options: Round trip, One way, Multi-city
  → click option "One way" [ref=e3]
```

### 2. Sort by Price
```
button "Sorted by top flights, Change sort order." [ref=e37]
  → click ref=e37
  → menu appears with menuitemradio options:
    - Top flights
    - Price
    - Departure time
    - Arrival time
    - Duration
    - Emissions
  → click "Price" [ref=e81]
```

### 3. Switch to Cheapest Tab
```
tab "Cheapest from [PRICE] Indonesian rupiahs" [ref=e15]
  → click ref=e15
```

## Flight List Item Structure

Each result is a `listitem` containing:
```
link "From [PRICE] Indonesian rupiahs. [stops] flight with [AIRLINE]. Operated by [OPERATOR]. Leaves [ORIGIN] at [DEP_TIME] ... arrives at [DEST] at [ARR_TIME]. Total duration [DURATION]. [emissions note]. Select flight" [ref=eXX]
button "Flight details..." [expanded=false, ref=eYY]
```

Sub-elements inside listitem (when fully expanded):
```
generic
  StaticText "DEP_TIME"
  StaticText "–"
  StaticText "ARR_TIME"
generic
  StaticText "AIRLINE"
  StaticText "·"
  StaticText "Operated by OPERATOR"
StaticText "DURATION"
StaticText "Nonstop"
StaticText "IDR[PRICE]"
```

## Price Parsing

- Text format: `From 1542400 Indonesian rupiahs.` or `IDR1,542,400`
- After switching to one-way, prices drop from "round trip total" to one-way
- Some flights show "Total price is unavailable" — skip these

## Airline Patterns (Indonesian Domestic)

Cheapest tier:
- Lion / Super Air Jet (IDR ~1.5M)
- Citilink Indonesia (IDR ~1.6M)

Premium tier:
- Garuda Indonesia (IDR ~1.9M+)
- Pelita Air Service (IDR ~1.6-1.7M)

## Known Snap Refs (Session-Specific)

These change every session — do not hardcode:
- Ticket type combobox: e49 → e38 after switch
- Sort button: e37 → e33 after selection
- Cheapest tab: e15 stable across snapshots
- Flight links: e40, e41, e42, e43, e44...
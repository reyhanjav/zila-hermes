# Template Adaptation Workflow

When the user asks for a new page "like this existing one," follow this workflow instead of generating from scratch.

## Step-by-Step

1. **Locate the existing source file**
   - Check the project directory (e.g., `/Users/reyhanjav/china-trip-public/`)
   - Look for `.html` files with similar names
   - If deployed URL given, `browser_navigate` to it, but prefer local source for full code

2. **Read the existing template**
   - Use `read_file` on the HTML source
   - Identify: CSS variables, layout structure, component patterns, interactive elements
   - Note the full file path for cloning

3. **Clone and adapt**
   - Copy the file structure, keep CSS/design system intact
   - Swap content: titles, dates, locations, costs, timeline items
   - Preserve: class names, variable names, script logic, responsive breakpoints
   - Update `<title>` and `<h1>` tags

4. **Deploy**
   - Add new file to same Firebase project directory
   - `firebase deploy --only hosting`
   - Verify at the new clean URL (e.g., `/bandung-trip`)

## Reyhan's Itinerary Design System

Used for trip planner pages (China, Bandung, future trips).

### CSS Variables
```css
:root {
  --bg: #0f1115;
  --bg-2: #161921;
  --card: #1c1f2a;
  --border: #2a2e3b;
  --text: #e2e4ea;
  --text-dim: #9aa0b0;
  --accent: #4fc3f7;
  --accent-2: #81c784;
  --accent-warn: #ffb74d;
}
```

### Page Structure (in order)
1. **Header**: emoji flag + trip name, dates, pax count, version switcher (5-day / 3-day / 7-day)
2. **Summary grid**: 4–6 stat cards (cost per category, total, per-person, days, squad size)
3. **Compare row**: 5-day vs 3-day (or other variant) pros/cons cards
4. **Cost table**: full breakdown with per-person subtotals in a lighter font
5. **Daily rundown**: expandable day cards (`onclick="this.classList.toggle('open')"`)
   - Each day: header with day number, title, tagline
   - Body: vertical timeline with time labels, item titles, descriptions, transport pills
6. **Transport cheat sheet**: table of routes, modes, times, costs
7. **Tips section**: bullet list with checkmark bullets
8. **Footer**: "Built for Reyhan · [Trip Name] · Version · Updated [Month Year]"

### Interactive Components
- **Expandable day cards**: `.day-card` with `.day-header` (clickable) and `.day-body` (collapsible via CSS max-height transition). First day gets `.open` class by default.
- **Transport pills**: inline flex badges showing mode, duration, cost
- **Badges**: colored labels (blue = dates, green = type, warn = tag)
- **Version switcher**: inline flex tab bar linking to alternate duration pages

### Cost Table Conventions
- Total row: `.total` class, bold accent color, top border
- Per-person notes: `.pp` class, smaller dim text next to total
- Right-align cost column

### Pitfalls When Adapting
- Forgetting to update the version-switcher `<a href>` paths
- Leaving old trip-specific content in timeline items (e.g., "baby free" when no babies)
- Not updating per-person calculations when pax count changes
- Forgetting `<title>` tag → browser tab still shows old trip name
- Missing footer update

---
name: mini-app-portal
description: Build expandable web portals with multiple mini-apps on static hosting
version: 1.0.0
author: Hermes Agent
license: MIT
platforms: [macos, linux, windows]
metadata:
  hermes:
    tags: [web, portal, firebase, hosting, mini-apps, automation, static-site]
    related_skills: [claude-design, github-repo-management]
---

# Mini-App Portal

Build a central landing page that hosts multiple mini-applications, each with automated content updates, deployed to static hosting.

## Trigger Conditions

- User wants to build a portal/dashboard with multiple apps
- User wants to host new tools/features on a single site
- User mentions "mini-apps", "portal", "dashboard", "expandable site"
- Context suggests adding functionality to an existing portal
- User says "later we will host new apps there"

## Design Principle

Start minimal. One hero section + app cards. Each new app is a new page linked from the portal. The user sets up infrastructure first, then delegates deployment.

## Workflow

### 1. Design the Portal Structure

- Create a main `index.html` landing page with app cards/grid
- Each card links to a separate mini-app page (e.g., `learning-hub.html`, `news.html`)
- Use consistent design system (CSS variables) across all apps
- Leave room for future apps — don't hardcode layout so new cards break the grid
- Responsive by default

### 2. Build Individual Mini-Apps

- Each app gets its own HTML page
- Self-contained CSS/JS unless shared components are genuinely needed
- Consider mobile responsiveness
- Keep apps focused: one purpose per app

### 2a. Clone and Adapt Existing Pages (Preferred)

When the user says "like this page" or "similar to X":
1. Check the project directory for the existing HTML source file
2. Read it to understand the design system (CSS variables, layout patterns, components)
3. Clone the file, change the content, preserve the structure
4. Do NOT generate a new design from scratch — consistency matters

This applies to: trip itineraries, event pages, documentation pages, dashboards that share a visual language.

### 3. Automate Content Updates

- Build Python scripts to fetch/update content (RSS, APIs, scraping)
- Store dynamic data in JSON files (e.g., `articles.json`, `news.json`)
- Use JavaScript `fetch()` to load JSON into HTML at runtime
- Script should be runnable manually AND via automation
- Handle API failures gracefully (show placeholder, don't crash)

### 4. Set Up Scheduled Updates

Options in order of preference:
1. **Cron jobs** (via `cronjob` tool) — easiest for agent-managed schedules
2. **GitHub Actions** — if repo is on GitHub
3. **macOS LaunchAgents** — for local service automation

Schedule should match content frequency (daily, weekdays only, etc.).

### 5. Deploy to Static Hosting

- **Firebase Hosting** is recommended (free tier, fast CDN, easy CLI)
- Update `.firebaserc` with project ID
- Run `firebase deploy` after content updates
- Verify deployment succeeded

## Key Files Structure

```
portal/
├── index.html              # Main portal landing page
├── learning-hub.html       # Mini-app 1
├── update_news.py          # Content automation script
├── fetch_learning_articles.py  # Another automation script
├── articles.json           # Dynamic data
├── firebase.json           # Hosting config
└── .firebaserc             # Project ID
```

## Pitfalls

- Hardcoding app layout so future additions break the grid
- Forgetting to update JSON data files before deploy
- Not handling API failures (script crashes, page shows nothing)
- Missing Firebase project ID in `.firebaserc`
- Not testing responsive layout
- Over-engineering automation — start manual, automate later
- Building one giant HTML file instead of separate pages
- Forgetting to link new apps from the main portal
- Not setting up `cronjob` or automation after building the script
- **Firebase SPA rewrite rule breaks multi-page static sites.** The default `{"source": "**", "destination": "/index.html"}` redirects ALL paths to index.html, causing external `<a href>` links to redirect back to the portal homepage. For multi-page apps (MPA), remove the rewrite entirely from `firebase.json`. See `references/firebase-spa-rewrite-pitfall.md`.
- **Adding `pointer-events: none` to child elements inside clickable cards.** This blocks click propagation from `<a>` tags to child elements. If using `<a>` wrapping block content, let clicks flow naturally. If using `<div onclick="window.open(url)">`, do NOT add `pointer-events: none` on children.
- Prefer proper `<a href>` tags over `onclick` handlers when possible — they work with middle-click, copy-link, and accessibility. Only fall back to `onclick` when `<a>` genuinely cannot wrap the markup.
- **Firebase CDN browser cache hides deploys.** After `firebase deploy`, browsers may still show stale content. Always verify with `curl` before declaring success. If curl shows correct content but user reports old content → instruct hard refresh (`Cmd+Shift+R`) or incognito. See `references/firebase-browser-cache-pitfall.md`.
- Asking for Firebase project ID on every deploy. Save it to memory immediately when provided.
- Mixing personas across portal pages. Match the tone the user sets for each context.
- Deploying without verifying the deployed file actually changed. Browser caches aggressively on Firebase CDN. Always hard-refresh or check `curl` output to confirm the deploy took effect.
- **Rebuilding from scratch when a local template exists.** If the user says "like this" or "similar to X page," check the project directory for existing HTML files first. Read the existing page source, understand its design system and structure, then clone and adapt. Do NOT generate a completely different design. See `references/template-adaptation-workflow.md`.

## Verification Checklist

- [ ] Portal loads without console errors
- [ ] All app cards are clickable and navigate correctly
- [ ] Mobile layout works
- [ ] Content automation script runs successfully
- [ ] Cron job is scheduled and shows next run time
- [ ] Content updates appear after deploy
- [ ] Firebase project ID is saved (memory or skill, not just config file)

## Support Files

- `references/firebase-git-setup.md` — `.gitignore` patterns and git init for Firebase portals
- `references/firebase-deploy-workflow.md` — Project IDs, deploy steps, troubleshooting
- `references/indonesia-news-sources.md` — Working RSS feeds and parsing patterns
- `references/firebase-spa-rewrite-pitfall.md` — SPA rewrite rule breaks multi-page static sites
- `references/firebase-browser-cache-pitfall.md` — Browser cache issues after deploy, hard refresh
- `references/autoresearch-content-ranking.md` — Iterative algorithm experiments for content curation

## Example Apps

- **News Aggregator**: Daily top stories from RSS feeds
- **Learning Hub**: Curated articles with daily updates + static resource library
- **Dashboard**: Metrics/visualizations with scheduled data refresh
- **Tool Collection**: Utilities like converters, calculators, generators
- **Trip Itinerary**: Expandable day cards, cost tables, transport cheat sheets, dark theme
  - Pattern: summary grid → cost breakdown table → expandable day cards (timeline per day) → transport cheat sheet → tips section
  - See `references/template-adaptation-workflow.md` for the design system details
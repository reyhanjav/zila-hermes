# Firebase SPA Rewrite Pitfall on Multi-Page Sites

## Problem

Firebase Hosting's default SPA (Single Page Application) rewrite rule:

```json
{
  "hosting": {
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

This catches ALL paths and serves `index.html`, which is correct for React/Vue SPAs that handle routing client-side.

**But for multi-page static sites (MPA), this breaks everything.** Every `<a href="learning-hub.html">` click gets rewritten to `index.html`. Every external link click may behave unexpectedly. Every hard refresh on a subpage shows the homepage.

## Symptom

User clicks a card linking to `https://site.com/learning-hub.html` (or an external URL like `github.com/...`) but ends up at `https://site.com/` (the portal homepage) instead.

## Root Cause

The `source: "**"` pattern matches EVERY request path, including navigation to other HTML files. Firebase serves `index.html` for all of them.

## Fix

For multi-page static sites, **remove the rewrite entirely**:

```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ]
  }
}
```

Firebase Hosting serves static files as-is when no rewrite matches. This allows:
- `/learning-hub.html` to serve `learning-hub.html`
- `/articles.json` to serve `articles.json`
- External links in `<a href>` to work normally (browser handles them, not Firebase)

## When to Keep SPA Rewrite

ONLY keep the SPA rewrite if the site is truly a single-page app (React, Vue, Svelte with client-side routing). For static HTML mini-app portals, remove it.

## Verification

After deploying with the fix:
```bash
# Should return the actual learning-hub.html content, not index.html
curl -s https://your-site.web.app/learning-hub.html | grep "<title>"

# Should show the actual subpage title, not the portal title
curl -s https://your-site.web.app/articles.json | head -1
```

If it still shows the portal title, the rewrite is still active or the deploy didn't take. Check browser cache too — Firebase CDN caches aggressively.
# Firebase Hosting Browser Cache Pitfall

## Problem

Firebase Hosting deploys new files immediately, but browsers cache aggressively via CDN. The user sees stale content even after a successful `firebase deploy`.

## Symptom

- `firebase deploy` shows success
- User refreshes the page but still sees old content
- `<a href>` links behave strangely or redirect unexpectedly
- Changes to HTML/CSS/JS don't appear

## Root Cause

Firebase CDN serves cached versions of files. The browser (and intermediate CDNs) cache static assets aggressively for performance. A normal refresh (`Cmd+R`) may still serve from cache.

## Fix

**Option 1: Hard Refresh** (user-side)
- `Cmd + Shift + R` (macOS)
- `Ctrl + Shift + R` (Windows/Linux)
- Or add cache-buster query param: `?v=2`, `?v=3`

**Option 2: Incognito/Private Window** (user-side)
- Opens fresh session without cached assets

**Option 3: Verify with curl** (agent-side)
```bash
curl -s https://your-site.web.app/page.html | grep "<title>"
```
- Bypasses browser cache entirely
- Confirms the deployed file is actually correct
- If curl shows correct content but browser doesn't → browser cache issue

**Option 4: Cache-Control Headers** (advanced)
Firebase Hosting respects cache headers. For dev/staging, add `Cache-Control: no-cache` headers. For production, use cache-busting filenames or query strings.

## Verification

After deploy, always verify with curl first:
```bash
# Check if the deployed file is actually updated
curl -s https://your-site.web.app/learning-hub.html | grep "changed-element"

# Check firebase.json on the server
curl -s https://your-site.web.app/firebase.json
```

If curl shows correct content but user reports wrong content → tell user to hard refresh or use incognito.

## Prevention

- After every deploy, verify with `curl` before telling user "it's live"
- If user says "still not working" after deploy → immediately suspect cache, not code
- Don't assume the deploy failed if the code looks correct — verify with curl

# Firebase Deployment Workflow — Session Notes

## Typical Portal Project ID
- `zila-a0f31` (Reyhan's main portal)

## Deploy Steps
```bash
cd /Users/reyhanjav/hermes-portal
firebase deploy
```

## Before First Deploy
1. Ensure `.firebaserc` contains the real project ID (not `YOUR_PROJECT_ID`)
2. Verify `firebase.json` points to correct public directory (usually `.`)
3. If `firebase login` not done, user must run it first

## User Pattern
- User sets up Firebase project and CLI himself
- Then delegates deploy/maintenance to agent
- Save project ID to memory immediately when provided — never ask again

## Troubleshooting
- "Invalid project id: YOUR_PROJECT_ID" → `.firebaserc` has placeholder, replace with real ID
- "Firebase Hosting Setup Complete" page showing → landing page not deployed yet, check file paths

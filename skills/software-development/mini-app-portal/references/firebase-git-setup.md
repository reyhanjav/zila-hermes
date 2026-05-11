# Firebase Project Git Setup

Typical `.gitignore` for Firebase-hosted mini-app portals:

```gitignore
# Firebase
.firebase/
.firebaserc
# Keep .firebaserc if you want CI/CD to know the project ID
# Remove the line above if project ID should be tracked

# Python
__pycache__/
*.pyc
*.pyo
.env
.venv/

# macOS
.DS_Store

# Node (if any build tools)
node_modules/
dist/

# Runtime data
.notifications/
*.log
```

> Note: `.firebaserc` contains the Firebase project ID. Track it if the repo is private and you want deploys to work without re-configuring. Ignore it if the project ID is sensitive or environment-specific.

## Initializing Git for an Existing Portal

```bash
cd /path/to/portal
git init
git add .
git commit -m "Initial commit"
```

Then create remote repo and push (see `github-repo-management` skill for auth options).

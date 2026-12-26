#!/bin/sh
set -e
# Without your own secrets, random ones are made at start, so sessions end when the container restarts.
random() { node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"; }
export ACCESS_TOKEN_SECRET="${ACCESS_TOKEN_SECRET:-$(random)}"
export REFRESH_TOKEN_SECRET="${REFRESH_TOKEN_SECRET:-$(random)}"
if [ "$SEED_DEMO" = "true" ]; then node scripts/seed.js; fi
exec node app.js

# Alongside

Send a friend a clip. Instead of guessing what they thought, watch their
reaction — captured automatically while they watch, synced back to the
moment it happened.

Phase 0 scope: YouTube links only, async delivery only. See
[`docs/data-retention.md`](docs/data-retention.md) for the data handling
policy, and the project's design artifact for the full product sketch
(screens, platform feasibility, architecture, replay-sync mechanics).

## Structure

- `mobile/` — React Native app (sender + recipient-with-app experience)
- `backend/` — API: share creation, consent logging, reaction upload/delivery
- `docs/` — policy and reference docs
- `.github/workflows/` — cloud builds: iOS (TestFlight) and Android (.apk)
- `render.yaml` — one-click hosting for the backend on Render

## Building for iPhone without a Mac

See [`docs/iphone-build.md`](docs/iphone-build.md). GitHub's hosted Macs
build and sign the app, and it installs on your phone through TestFlight.
Every push to `mobile/` also runs an unsigned iOS compile check and an
Android `.apk` build.

## Status

Core flow implemented end-to-end: share creation, consent, reaction capture,
and sender replay. All async, YouTube-only (Phase 0 scope). Share links open
a landing page that hands off to the app (`alongside://s/<token>`).

## Before App Store submission

TestFlight testing works today. These are needed before a public release:

- **Real storage.** The backend keeps shares in memory and reactions on
  local disk, so they vanish on restart. Move to a database + S3/GCS.
- **Retention jobs.** The consent screen promises reactions delete after 7
  days ([policy](docs/data-retention.md)) — that job doesn't exist yet, so
  either build it or change the copy before real users see it.
- **Recipient delete + iOS screenshot notice** from the retention policy.
- **Sent-shares list survives app restarts** (currently in memory).
- **Privacy policy URL** and App Privacy answers in App Store Connect.
- **Report/block** for reactions, which Apple may ask for under its
  user-generated-content rule (1.2).
- Proper icon and Android release signing key.

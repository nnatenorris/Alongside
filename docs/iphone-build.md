# Getting Alongside onto your iPhone (no Mac needed)

GitHub's own Mac machines build the app, Apple's TestFlight installs it on
your phone, and Render hosts the server. Every step below works from
Safari on an iPhone. For GitHub and Apple's developer sites, tap **aA →
Request Desktop Website** if a page is missing buttons.

You do this once. After that, a new build takes one tap.

---

## 1. Join the Apple Developer Program ($99/year)

Install the **Apple Developer** app from the App Store → Account → Enroll.
Approval is usually same-day to 2 days. Nothing else in steps 4–6 works
until it's approved, so start here.

## 2. Put the server online (free)

The app needs a server on the internet — your phone can't reach a laptop's
`localhost`.

1. Go to **render.com** → sign in with GitHub.
2. **New + → Blueprint** → pick the `alongside` repo → **Apply**.
   (It reads `render.yaml` from the repo.)
3. When it says *Live*, copy the address at the top, e.g.
   `https://alongside-api.onrender.com`. Open `…/healthz` — you should see
   `{"ok":true}`.

Free-tier caveats, fine for testing: the server naps after 15 minutes idle
(first request then takes ~50 s), and **shares and reactions are wiped
whenever it restarts or redeploys**. Real storage is a later step.

## 3. Tell GitHub the server address

github.com/nnatenorris/alongside → **Settings → Secrets and variables →
Actions → Variables tab → New repository variable**

| Name | Value |
| --- | --- |
| `API_BASE_URL` | the Render address from step 2 |

## 4. Reserve the app's ID with Apple

developer.apple.com/account → **Certificates, IDs & Profiles → Identifiers →
+ → App IDs → App**

- Description: `Alongside`
- Bundle ID (Explicit): `com.alongside.app`
- Capabilities: leave the defaults.

If Apple says that ID is taken, use something like
`com.yourname.alongside`, and add a second GitHub **variable**
`IOS_BUNDLE_ID` with that value.

While you're on the developer site, note your **Team ID** (Membership
details — 10 characters like `AB12CD34EF`).

## 5. Create the app listing

appstoreconnect.apple.com → **Apps → + → New App**

- Platform iOS · Name `Alongside` (must be unique on the App Store; if it's
  taken, try e.g. "Alongside – Reactions") · Language English
- Bundle ID: the one from step 4 · SKU: `alongside`
- User access: Full Access

## 6. Make a key so GitHub can sign and upload for you

App Store Connect → **Users and Access → Integrations → App Store Connect
API → Team Keys → +**

- Name `GitHub builds` · Access **Admin** (needed so it can create the
  signing certificate)
- Note the **Issuer ID** (top of the page) and the key's **Key ID**.
- **Download API Key** — Apple only lets you download it once. It lands in
  the Files app → Downloads as `AuthKey_XXXXXXXXXX.p8`.

To copy its contents on iPhone: in Files, long-press it → **Rename** → change
`.p8` to `.txt` → open it → select all → Copy. You should have text starting
with `-----BEGIN PRIVATE KEY-----`. Delete the file afterwards.

## 7. Give GitHub the keys (stored encrypted, never shown again)

github.com/nnatenorris/alongside → **Settings → Secrets and variables →
Actions → Secrets tab → New repository secret**, four times:

| Name | Value |
| --- | --- |
| `APPLE_TEAM_ID` | Team ID from step 4 |
| `ASC_KEY_ID` | Key ID from step 6 |
| `ASC_ISSUER_ID` | Issuer ID from step 6 |
| `ASC_KEY_P8` | the whole copied key text, including the BEGIN/END lines |

## 8. Build

github.com/nnatenorris/alongside → **Actions → iOS → Run workflow → Run**.
It takes about 20–30 minutes. A green check means the build was uploaded to
Apple. (The button only appears once this workflow is on the `master`
branch.)

## 9. Install on your phone

1. App Store Connect → your app → **TestFlight** → wait for the build to
   finish "Processing" (5–30 min; Apple emails you).
2. **Internal Testing → +** create a group → add yourself (your Apple ID
   email).
3. Install **TestFlight** from the App Store, open the invite email on your
   phone, tap **Install**.

Each later build: Actions → iOS → Run workflow, then update in TestFlight.

---

## Testing with just one iPhone

You can be both people:

1. **Send a clip** → paste a YouTube link → **Send for a reaction**.
2. Tap **Share link…** → text it to yourself (or to a friend with the app).
3. Tap the link in Messages → **Open in Alongside** → the consent screen →
   **Allow & Watch**. The front camera records while the video plays.
4. Back on Home, pull down to refresh — the share shows *reacted*. Tap it to
   watch the reaction synced to the video.

Friends can test too: add them as TestFlight testers (internal: up to 100
people on your team; external: up to 10,000, after a short Apple review).

## Android

Every push also builds an Android `.apk` (Actions → Android → latest run →
**Artifacts**). It's signed with a debug key — fine for sideloading onto a
friend's Android phone, but the Play Store needs a real upload key first.

## Publishing to the App Store (later)

Once you're happy in TestFlight: App Store Connect → your app → fill in
the listing (screenshots, description, privacy policy URL, age rating, App
Privacy answers — camera/microphone video is collected and linked to the
share) → pick the TestFlight build → **Submit for Review**. Things Apple
will check that aren't done yet are listed in the README's *Before App Store
submission* section.

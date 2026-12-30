# Travello PWA

A mobile-first installable web-app starter for Android. It uses a dark navy, electric-blue and gold visual style.

## Features in this prototype
- Installable PWA structure (manifest, icon and service worker)
- Mobile dashboard and sample trips (Egypt, Whistler, Bangkok)
- Add and search destinations
- Budget tracker (CAD)
- Interactive travel checklist
- Trip workspace cards
- Links to Google Maps and Canadian travel advisories
- Local browser storage and basic offline caching

## Install on an Android phone
A PWA must be served from an HTTPS website (or localhost) before Chrome offers installation. A ZIP opened directly from Downloads will not install as an app.

One phone-only publishing route:
1. Download and extract this ZIP using your Android file manager.
2. In Chrome, sign in to GitHub and create a new public repository named `travello`.
3. Upload the extracted files and folders, preserving their structure.
4. In the repository, open **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the HTTPS site.
7. Open the published site in Chrome on Android → menu ⋮ → **Install app** or **Add to Home screen**.

GitHub's interface can change. Keep the repository public if using the free Pages option, and do not upload private travel documents or personal data to it.

## Important limitations
This is a local-first prototype. Trips, checklist and budget are saved in the browser on that device. They are not shared with friends and are not backed up to a server. There is no user login, live booking, live visa checker, turn-by-turn navigation, encrypted document vault or photo cloud storage yet. The Maps and official travel-advice links open external websites.

Before using real personal documents, add a secure backend, authentication, access controls and encrypted storage. Never put API keys or passport/payment information in this public website repository.

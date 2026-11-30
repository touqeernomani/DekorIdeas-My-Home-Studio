# Dekor Ideas — My Home Studio

**GitHub-ready MVP (v0.1)** for DekorIdeas.com using your original botanical `d` mark.

## Working now

- Mobile-friendly Explore dashboard with six sections
- 2D top-down room planner: set room size, add/drag/rotate/resize/delete furniture, undo, sample room and PNG export
- Moodboards: movable colors, furniture cards and text notes, PNG export
- Paint, wallpaper, furniture clearance, and basic color palette calculators
- Verified Dekor Ideas free-guide/article landing-page links
- Local project saving, reopening, JSON backup and restore
- GitHub Pages browser testing and GitHub Actions Android **debug APK** workflow

**Not implemented yet:** realistic 3D rendering, camera AR, true product catalog/API integration, user accounts, cloud sync, checkout, AI photo editing, and Google Play release signing. None of these are presented as working features in the app. All projects live in **local browser/device storage** until a backend is added.

## GitHub upload and browser testing — simplest first step

1. Create a repository on GitHub called `dekor-ideas-my-home-studio` (public for free GitHub Pages on standard accounts).
2. Upload **all files and folders from this ZIP**, preserving `.github/workflows/`, `www/`, etc. Ensure `main` is the default branch.
3. In the repository, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open **Actions → Deploy browser test (GitHub Pages)** and wait for a successful run, then select its deployment URL. You can also run the workflow from **Run workflow**.
5. Open the URL in Chrome on Android and test dragging furniture, saving, and exporting.

## Android APK from GitHub (no Android Studio required on your PC for CI build)

1. In **Actions**, open **Build Android test APK**, choose **Run workflow**.
2. When it succeeds, open the run and download **DekorIdeas-Android-Test-APK** from **Artifacts**.
3. Extract the downloaded archive and install the `app-debug.apk` on an Android device. Android may require allowing installation from your browser/file manager.
4. **Debug APK is for testing only**, not a Play Store submission.

The workflow creates the native Android project on the GitHub runner using Capacitor 8. The first build downloads Node/npm/Android dependencies and requires network access. The workflow has been prepared but **not verified by a GitHub Actions run**.

## Local development

Browser: serve `www` with any static HTTP server, e.g. `python -m http.server 8000 --directory www` and open `http://localhost:8000`.

Android locally (optional): install Node 22+, JDK 21, Android SDK/Studio, then `npm install && npx cap add android && npx cap open android`.

## Publishing later to Google Play

Do **not** upload a debug APK as the production application. To publish, choose/finalize the application ID, test on real devices, add privacy policy, content and data-safety disclosures, use a signed **Android App Bundle (.aab)**, enroll in Play App Signing, and follow any Google Play testing/production eligibility rules. Never put keystore passwords, private signing keys, affiliate API credentials or server secrets into a public GitHub repository. Signed release automation can be added with GitHub encrypted Actions secrets once ready.

## Architecture, limits and future API

This is an **offline-first static web app** packaged via Capacitor. `www/app.js` owns UI state and calculations, backed by `localStorage`. There is **no public or private backend API** yet. The next phase should use e.g. Supabase with authentication, row-level security, database tables (`users`, `projects`, `room_items`, `moodboards`), image storage, and server-side integration for any sensitive services. Never embed Amazon secret credentials or private AI keys in the mobile app or browser JavaScript.

Amazon mobile affiliate and Google Play digital-goods terms need independent approval/policy review before integrating in-app affiliate links or premium ebook purchasing.

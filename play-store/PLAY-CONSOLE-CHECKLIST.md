# Dekor Ideas — Google Play public-release checklist

Current state: source checked and signed-AAB workflow supplied. NOT yet published or Play-approved.

## Prerequisites
- Use existing Play Console app if one already exists. Package ID: `com.dekorideas.myhomestudio`.
- Verify developer account and production eligibility. For qualifying newer personal accounts, maintain at least 12 opted-in closed testers for 14 consecutive days, then apply for production access.
- Complete developer/contact verification, Play App Signing and any required identity checks.

## Signing secrets (required before running new GitHub workflow)
Never commit your private upload keystore or passwords to GitHub, never paste them into ChatGPT.
Create and safeguard a persistent Android upload keystore. Keep an offline backup. In GitHub repository Settings > Secrets and variables > Actions, configure:
- `PLAY_UPLOAD_KEYSTORE_BASE64`: base64-encoded bytes of the JKS upload keystore, **not** a password.
- `PLAY_UPLOAD_KEYSTORE_PASSWORD`: keystore password.
- `PLAY_UPLOAD_KEY_ALIAS`: key alias.
- `PLAY_UPLOAD_KEY_PASSWORD`: private key password.

You can create a new upload key using Android Studio or `keytool`; manage the key locally and securely. A lost upload key may require an upload-key reset through Play App Signing. If an existing Play app already uses an upload key, do not change keys without checking the Play Console signing settings.

Run GitHub Actions > Build Google Play signed AAB > Run workflow. Download the AAB artifact only after a green successful run. An `.aab` is not directly installable; Play Console generates installable APKs from it.

## Store listing
- App name and short description (see STORE-LISTING.txt)
- Full description; app type / category; contact email; privacy-policy URL
- 512×512 app icon; 1024×500 feature graphic; genuine phone screenshots

## App content declarations — complete truthfully in Play Console
- Privacy policy and Data safety (based on final build and SDK checks)
- App access (no login in reviewed version), ads, target audience and content rating
- Any permission requests, government / financial / health declarations if relevant
- Pricing and countries/regions, Play App Signing / integrity requirements

## Releases
- Target SDK 36+ (this workflow sets 36). Check Play Console pre-launch report.
- Generate signed AAB, first upload to internal/closed track, review warnings.
- Test room planning, saved data after app upgrade, visual rendering, offline mode, export/share, backup/restore, system navigation, external links on multiple Android versions.
- Apply for production access when eligible. Submit production release and await Google's review before claiming publicly available.

## Notes
- This kit uses the user-uploaded working v0.6 source, not an unverified newer GitHub revision.
- Google Play may require target SDK upgrades or SDK updates after these files are prepared.
- Do not enable Pro purchase UI as a live sale until Play Billing and secure entitlement verification are implemented.
- For later app updates, increase Android `versionCode` beyond `1` and update `versionName` in `scripts/prepare-play-release.mjs`.

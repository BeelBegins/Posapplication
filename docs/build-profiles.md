# Ai Matic Build Profiles

`src/config/product-profiles.json` is the build-profile source of truth. Every profile declares its product ID, name, allowed platforms, Android application ID and launch orientation, storage namespace, authentication mode, and features. Android products launch sensor-aware portrait; Electron has no orientation constraint.

## Enabled builds

```text
npm run build:pos:electron
npm run build:pos:android:web
npm run android:pos:sync
npm run android:pos:apk
npm run build:restaurant:android:web
npm run android:restaurant:sync
npm run android:restaurant:apk
npm run build:sales:android:web
npm run android:sales:apk
```

The original commands remain supported and continue to build Retail POS:

```text
npm run build
npm run dist
npm run android:sync
npm run android:apk
```

Restaurant and Sales are enabled focused builds with separate application IDs. The Shopping product was retired on 2026-12-16 (replaced by Siezal Commerce). Restaurant is a complete, isolated waiter UX prototype using local mock data until its permission-enforcing ERPNext integration is implemented.

Electron remains a POS-only target. Each Android build has a distinct application ID and storage namespace. The release workflow publishes one APK and AAB per enabled product.

The native ML Kit barcode plugin is included only in POS and Sales, where scanning is live. Restaurant's scanner affordance remains a prototype action until the real catalogue repository is connected, so its APK stays lightweight.

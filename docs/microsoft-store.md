# Microsoft Store (Windows POS)

We ship the Windows POS to the Microsoft Store as an **MSIX/AppX package**.
This is the free route: individual Partner Center accounts are free, and the
Store signs MSIX packages itself, so no code-signing certificate is needed.
The GitHub NSIS installer (`npm run release`) is unchanged and still
self-updates.

## Store identity (done 2026-12-17)

The name "Aimatic POS" is reserved in Partner Center (Store ID `9PFFX3W1GJCN`).
Submit the app within three months or the reservation lapses. The values from
Product management → Product identity are in `package.json` → `build.appx`:

- `identityName`: `aimatic.tech.AimaticPOS`
- `publisher`: `CN=079EDC7E-3FE2-4202-9431-6409940A5945`
- `publisherDisplayName`: `aimatic.tech`

They must match Partner Center exactly or the upload is rejected.

## Build

- CI: Actions → "Build Microsoft Store package (MSIX)" → Run workflow →
  download the `microsoft-store-package` artifact.
- Or on Windows: `npm run dist:store` → `dist-installer/Aimatic-POS-App-Store-<version>.appx`.

MSIX cannot be built on Linux/WSL (it needs Windows `makeappx`).

## What changes in the Store build

Electron sets `process.windowsStore` for Store installs. When it is true
(`src/main.ts`):

- electron-updater never runs; update IPC calls return
  "Updates for this app are delivered by Microsoft Store."
- "Show available versions" / install-any-release (downloads and runs a GitHub
  `.exe`) is disabled. Store policy 10.2 forbids self-updating and running
  downloaded code.
- Settings and the login screen hide the update buttons and GitHub token.

Updates: bump `package.json` version, build a new package, submit it in
Partner Center.

## Submission checklist

- [x] Real identity values in `build.appx`
- [ ] Privacy policy URL (the app stores customer and cashier data)
- [ ] Screenshots, at least 1366×768, of the POS screen
- [ ] **Certification notes**: a demo ERPNext URL, terminal API key/secret and
      cashier login. Reviewers cannot test the app without a server, and will
      fail it as "app does not work".
- [ ] Category: Business; age rating questionnaire
- [ ] Listing name/description must not use "ERPNext" (Frappe trademark) as
      the product name

# Instructify CPD Academy — Deployment & Operations Guide

**Instructify CPD Academy** (*Empowering Teachers Through Digital Skills*) is a cross-platform Progressive Web App (PWA) built with React, TypeScript, Tailwind CSS, and Firebase.

## 1. Local Development (Works Immediately in Demo Mode)

```powershell
cd c:\instructify\cpd-academy
npm install
npm run dev
```

Open `http://localhost:5173`.
- Built-in **Demo Accounts** (one-click on `/auth`):
  - **Teacher**: `teacher@instructify.co.ke`
  - **Instructor**: `instructor@instructify.co.ke`
  - **Administrator**: `admin@instructify.co.ke`
- Sample verifiable certificate code for `/verify`: `ICPD-VER-8F4K2A`.

## 2. Production Firebase & M-Pesa Daraja Setup

1. Copy `.env.example` to `.env.local` and set your Firebase Web SDK keys, Cloud Functions API URL (`VITE_API_BASE_URL`), and **set `VITE_ALLOW_DEMO_MODE=false`** so simulated payments are strictly disabled in production.
2. Configure Firebase CLI and deploy security rules, Cloud Functions, and Hosting:

```powershell
firebase login
firebase use --add
firebase deploy --only firestore:rules,storage:rules,functions
npm run build
firebase deploy --only hosting
```

3. Set Safaricom M-Pesa Daraja secrets for Cloud Functions:
   - `MPESA_ENV` (`sandbox` or `production`)
   - `MPESA_CONSUMER_KEY`
   - `MPESA_CONSUMER_SECRET`
   - `MPESA_SHORTCODE`
   - `MPESA_PASSKEY`
   - `MPESA_CALLBACK_URL` (`https://<region>-<project>.cloudfunctions.net/api/payments/mpesa-callback`)

> **Security Rule**: Paid courses are never unlocked from client-side claims. `firestore.rules` blocks client-side enrolment creation; access unlocks exclusively inside the `/payments/mpesa-callback` server transaction after Safaricom confirms `ResultCode === 0`.

## 3. Installing as an App (Windows & Android PWA)

- **Android (Chrome/Edge)**: Open the deployed HTTPS URL → tap **Install App** in the top bar or browser menu → *Add to Home Screen*.
- **Windows (Chrome/Edge)**: Click the **Install** icon in the address bar or the **Install App** button in the academy header.

## 4. Compliance & Certification Notes

- **Certificates**: Generated strictly as *Instructify CPD Academy Certificates of Completion* with QR verification. Do not describe certificates as TSC-accredited unless official accreditation is granted.
- **Kenya Data Protection Act, 2019**: The public verification endpoint (`/verify/:code`) returns only the holder’s name, course completed, completion date, certificate number, and verification status — withholding email, phone, and school records.

## 5. Windows Desktop Installer (.exe)

A self-contained Windows Setup executable with the embedded **Instructify CPD Academy** icon is pre-built at:

- `release/Instructify-CPD-Academy-Setup.exe`

Double-click to install into `%LocalAppData%\Instructify CPD Academy` (no Administrator password required). It creates a Desktop shortcut and Start Menu entry with the Instructify icon and registers cleanly in Windows **Settings → Apps** for one-click uninstall.

To rebuild the `.exe` after code updates:
```powershell
cd c:\instructify\cpd-academy
npm.cmd run build
powershell -ExecutionPolicy Bypass -File .\installer\build-windows-installer.ps1
```

## 6. Android Installable Package (.apk)

- **Automatic Cloud Build (GitHub Actions)**: Every push to `cpd-academy/` (or manual click of **Actions → Build Instructify CPD Academy Android APK → Run workflow**) compiles `Instructify-CPD-Academy.apk` with all 5 branded launcher icon densities (`mdpi`–`xxxhdpi`) and publishes it under **Artifacts**.
- **Local Android Studio Build**:
  ```powershell
  cd c:\instructify\cpd-academy
  npm.cmd install --no-save @capacitor/core @capacitor/cli @capacitor/android
  npm.cmd run build
  npx cap add android
  powershell -ExecutionPolicy Bypass -File .\installer\apply-android-icons.ps1
  npx cap open android
  ```

# V.L.M. Hr. Sec. English School — Multi-Campus Website & Admin CMS (Firebase)

Production-ready React 18 + Vite + Tailwind CSS + **Firebase** (Auth, Cloud Firestore, Storage & Hosting) website and Admin CMS for **V.L.M. Hr. Sec. English School** (Sundar Nagar, Sejbahar, and Khilora campuses in Raipur, Chhattisgarh).

## 1. Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 2. Requested Skills, Registries & Component Setup

```bash
# Skiper UI skiper40 (adapted next/link -> react-router-dom Link for Vite)
npx shadcn@latest add @skiper-ui/skiper40

# React Bits SpotlightCard
npx shadcn@latest add @react-bits/SpotlightCard-JS-TW

# Agent Skills
npx skills add https://github.com/anthropics/skills --skill frontend-design
npx skills add https://github.com/DavidHDev/react-bits --skill react-bits
# MotionSites AI skills: https://github.com/Motionsites-AI/claude-skill.git
```

## 3. Firebase Setup

### A. Create / Select Project & Register Web App
1. Open [Firebase Console](https://console.firebase.google.com) and open your existing project.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Enable **Cloud Firestore** (default database `(default)`).
4. Enable **Firebase Storage** (default bucket).
5. Copy your Web App SDK config values from **Project Settings → General → Your apps** into `.env` (copied from [`.env.example`](.env.example)):

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT_ID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT_ID.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### B. Deploy Security Rules & Indexes
```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use YOUR_PROJECT_ID
npx -y firebase-tools@latest deploy --only firestore:rules,firestore:indexes,storage
```

- [`firestore.rules`](firestore.rules): Public read only on published/active CMS content; `create`-only on `inquiries` & `grievances` (zero public read); full CRUD restricted to documents existing in `admin_users/{uid}`.
- [`storage.rules`](storage.rules): Public read on `school-media/**` & `school-documents/**`; admin-only write with MIME & size caps (`5 MB` images, `15 MB` PDFs).
- [`firestore.indexes.json`](firestore.indexes.json): Composite indexes for public filtering queries.

### C. Create the First Admin User
1. In **Firebase Console → Authentication → Users**, click **Add user** (enter email & password) and copy the generated **User UID**.
2. In **Cloud Firestore → Data**, click **Start collection → `admin_users`**.
3. Set **Document ID** to the exact copied **User UID** with fields:
   - `user_id` (string): `<same User UID>`
   - `email` (string): `admin@vlmenglishschool.in`
   - `full_name` (string): `School Administrator`
   - `role` (string): `super_admin`
   - `campus_id` (null): `null`
4. Open `/admin/login`, sign in, and click **"Seed Default School Data"** on the Dashboard to populate all 3 Raipur campuses, verified contacts, leadership messages, notices, documents, and gallery placeholders in one click.

### Without Firebase `.env` Keys (Preview Mode)
When `VITE_FIREBASE_*` keys are missing, the public site renders smoothly from `src/data/seedData.js`. Admission inquiries still generate `VLM-2026-XXXX` codes, WhatsApp handoffs, and printable slips locally; `/admin/login` displays a setup banner.

## 4. Deploy to Firebase Hosting

```bash
npm run build
npx -y firebase-tools@latest deploy --only hosting
```

[`firebase.json`](firebase.json) is preconfigured to serve `dist/` with SPA fallback rewrites (`** → /index.html`).

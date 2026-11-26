# SALIS AUTO — Mobile Application (Task 2)

A customer-facing React Native mobile application built with **Expo**, **Expo Router**, **TypeScript (Strict Mode)**, and **TanStack Query** for tracking vehicle maintenance and repair progress at **SALIS AUTO** workshop.

Arabic is the primary, default language with full **RTL** layout support, live English LTR switching, real-time quotation approval/rejection workflows, and an interactive 6-stage repair progress timeline.

---

## 1. Track My Repair (Direct Entry Point)

In strict accordance with the original technical task requirements:
- The mobile app is a customer-facing repair tracking screen (**Track My Repair** / **متابعة صيانة مركبتي**), NOT an internal workshop administration dashboard.
- There are **no login, registration, or account management** screens.
- When the app opens, it connects directly to the shared Mock API to load the seeded demo repair job: **`jc-103`** (**GMC Yukon 2022**, plate: **`د س ر 7710` / `DSR 7710`**).
- `jc-103` is seeded at the **`AWAITING_APPROVAL`** (بانتظار الموافقة) stage so that the complete customer quotation review and decision workflow can be demonstrated immediately upon launching the app.

### Demo Repair Information (`jc-103`)
| Property | Value |
|---|---|
| **Job Card ID** | `jc-103` |
| **Job Number** | `JC-2026-0103` |
| **Vehicle** | جي إم سي يوكن 2022 (GMC Yukon 2022) |
| **Plate Number** | `د س ر 7710` (DSR 7710) |
| **Initial Stage** | `AWAITING_APPROVAL` (بانتظار الموافقة) |
| **Supervising Technician** | طارق المالكي (Tariq Al-Malki) |
| **Workshop Name** | مركز سلس أوتو لصيانة السيارات (SALIS AUTO Service Center) |

---

## 2. Main Features

### A. Vehicle & Repair Information
- Displays car make, model, model year, and Saudi plate number formatted in a plate badge.
- Displays job number, current status badge, customer name, and workshop reception notes.

### B. Vertical 6-Stage Repair Progress Tracker
Displays all 6 repair stages in their exact sequential order:
1. `CHECKED_IN` (تم الاستلام)
2. `INSPECTION` (الفحص والتشخيص)
3. `AWAITING_APPROVAL` (بانتظار الموافقة)
4. `IN_REPAIR` (قيد الإصلاح)
5. `QUALITY_CHECK` (فحص الجودة)
6. `READY_FOR_DELIVERY` (جاهز للتسليم)

- Visual indicators distinguish completed stages (green checkmark), the active in-progress stage (blue pulsing badge), and upcoming stages.
- Displays stage timestamps from job history.

### C. Quotation Breakdown & Decision Flow
When the job stage is `AWAITING_APPROVAL`:
- Prominent action banner informs the customer that quotation approval is required to begin repairs.
- Itemized breakdown of **Labour & Mechanical Services**, **Spare Parts & Consumables**, and **Diagnostics**:
  - Item name, category badge, quantity, unit price in SAR, and line total.
- Accurate monetary calculations:
  - **Subtotal**: Sum of all line items.
  - **VAT (15%)**: 15% value-added tax calculated with integer half-up arithmetic.
  - **Grand Total**: Subtotal + VAT in SAR.
- Two distinct action buttons:
  - **الموافقة على عرض السعر / Approve Quotation** (Success green)
  - **رفض عرض السعر / Reject Quotation** (Danger outline)
- **Confirmation Dialog**: Opens a native modal with localized warning/confirmation text before submitting the decision.
- Prevents duplicate submissions while requests are in flight.
- Sends payload to Mock API:
  ```json
  POST /api/job-cards/:id/quote-decision
  {
    "decision": "approve"  // or "reject"
  }
  ```
- Instant optimistic update & cache synchronization:
  - On **Approve**: advances stage to `IN_REPAIR` (قيد الإصلاح) with an approved confirmation banner.
  - On **Reject**: advances stage to `READY_FOR_DELIVERY` (جاهز للتسليم) with an alert banner.

### D. Workshop & Technician Details
- Workshop name, address, working hours, and certified senior technician details.
- Direct contact action buttons:
  - Phone call (`tel:+966114567890`)
  - WhatsApp chat (`https://wa.me/966501234567`)

### E. Localization & True RTL
- Arabic is the default language.
- Real RTL layout direction using React Native layout conventions.
- One-tap language switcher (`LanguageToggle`) to switch to English (LTR) and back.
- All labels, stages, descriptions, currency, and error messages are localized.

### F. States & Network Resilience
- **Loading Skeleton**: Shimmer skeleton layout during data fetching.
- **Pull-to-Refresh**: Native `RefreshControl` to reload job details at any time.
- **Error State**: Informative error screen with retry button and physical device network configuration instructions.

---

## 3. Technology Stack

- **Runtime & Framework**: React Native 0.88, Expo SDK 58 (Expo Go compatible)
- **Navigation**: Expo Router (file-based routing in `src/app/`)
- **Language**: TypeScript (strict mode)
- **Server State & Caching**: TanStack Query (`@tanstack/react-query` v5)
- **Validation**: Zod
- **Styling**: React Native StyleSheet with unified theme system (`THEME`)
- **Testing**: Jest, `jest-expo`, `@testing-library/react-native`

---

## 4. Project Structure

```
salis-auto-mobile/
├── src/
│   ├── app/                      # Expo Router screens
│   │   ├── _layout.tsx           # Providers (QueryClient, Locale, SafeArea)
│   │   ├── index.tsx             # Track My Repair Screen (Main Customer Entry Point)
│   │   ├── quotation.tsx         # Standalone Quotation Screen (Auxiliary route)
│   │   └── __tests__/            # Screen-level integration tests
│   ├── components/               # Reusable mobile UI components
│   │   ├── ConfirmationModal.tsx # Native Approve/Reject modal dialog
│   │   ├── ErrorState.tsx        # Error banner with retry & network tip
│   │   ├── JobProgressTracker.tsx# 6-stage vertical timeline stepper
│   │   ├── LanguageToggle.tsx    # Arabic (RTL) / English (LTR) toggle
│   │   ├── LoadingSkeleton.tsx   # Shimmer loading skeleton
│   │   ├── QuotationBreakdown.tsx# Itemized lines, subtotal, 15% VAT & total
│   │   ├── StatusBadge.tsx       # Stage badge with color tokens
│   │   ├── VehicleCard.tsx       # Vehicle info, plate badge, job number
│   │   └── WorkshopInfoCard.tsx  # Workshop contact, technician & notes
│   ├── constants/
│   │   ├── stages.ts             # 6-stage definitions & DEMO_JOB_CARD_ID ('jc-103')
│   │   ├── theme.ts              # Colors, spacing, radii, typography, shadows
│   │   └── workshop.ts           # Workshop contact details & hours
│   ├── hooks/
│   │   ├── useJobCard.ts         # Query hook for job card detail by ID
│   │   └── useQuoteDecision.ts   # Mutation hook for quote approval/rejection
│   ├── i18n/
│   │   ├── LocaleContext.tsx     # Language state, RTL toggle, money formatter
│   │   └── translations.ts       # Full Arabic & English dictionaries
│   ├── services/
│   │   ├── config.ts             # Dynamic API base URL resolver (LAN IP / env)
│   │   └── jobCardsApi.ts        # API client for GET & POST endpoints
│   ├── types/
│   │   └── jobCard.ts            # Zod schemas & TypeScript types
│   └── utils/
│       └── money.ts              # Integer halala calculations (15% VAT)
├── app.json                      # Expo application configuration
├── package.json
└── tsconfig.json
```

---

## 5. Connecting Mobile App to the Web Mock API

The mobile app communicates with the existing Mock API running on the Web application (`salis-auto-frontend`).

### A. Start the Web Mock API Server
In the web application directory:
```bash
cd "d:\02 Web\freelance\01 react\salis-auto-frontend"
npm run dev
# The API server runs at http://localhost:5173
```

### B. Configure LAN IP for Physical Devices (Expo Go)
> **Important**: When running Expo Go on a physical phone, `localhost` points to the phone itself, NOT your development computer.

1. Find your computer's local IP address:
   - **Windows**: Run `ipconfig` in PowerShell / Command Prompt and locate `IPv4 Address` (e.g. `192.168.1.100`).
   - **macOS / Linux**: Run `ifconfig` or `ip a` (e.g. `192.168.1.100`).

2. In the `salis-auto-mobile` directory, create or edit `.env`:
   ```bash
   EXPO_PUBLIC_API_URL=http://<YOUR_COMPUTER_LAN_IP>:5173
   ```
   *Example:*
   ```bash
   EXPO_PUBLIC_API_URL=http://192.168.1.100:5173
   ```

3. Ensure both your computer and your phone are connected to the same Wi-Fi network.

### C. Start the Mobile App
```bash
cd "d:\02 Web\freelance\01 react\salis-auto-mobile"
npx expo start
```
Scan the QR code with the Expo Go app on your phone.

---

## 6. Verification & Quality Checks

Run the verification commands to ensure zero regressions:

```bash
# 1. Run all unit and integration tests (31 tests across 7 suites)
npm test

# 2. Strict TypeScript type check
npx tsc --noEmit

# 3. Expo Doctor health check
npx expo-doctor
```

All 20 Expo doctor diagnostic checks and all 31 automated tests pass successfully.

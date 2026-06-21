master_mobile/
├─ app/
│  ├─ _layout.tsx
│  ├─ +not-found.tsx
│  ├─ (public)/
│  │  ├─ _layout.tsx
│  │  ├─ login.tsx
│  │  └─ onboarding.tsx
│  ├─ (app)/
│  │  ├─ _layout.tsx
│  │  ├─ (tabs)/
│  │  │  ├─ _layout.tsx
│  │  │  ├─ index.tsx
│  │  │  ├─ tasks.tsx
│  │  │  ├─ files.tsx
│  │  │  └─ settings.tsx
│  │  ├─ task/
│  │  │  └─ [id].tsx
│  │  └─ modal/
│  │     └─ upload.tsx
│  └─ widgets/
│     └─ order-status.widget.tsx
│
├─ src/
│  ├─ app/
│  │  ├─ providers/
│  │  │  ├─ AppProviders.tsx
│  │  │  ├─ QueryProvider.tsx
│  │  │  ├─ ThemeProvider.tsx
│  │  │  └─ AuthGate.tsx
│  │  ├─ navigation/
│  │  │  ├─ route-guards.ts
│  │  │  └─ route-types.ts
│  │  └─ bootstrap/
│  │     ├─ loadFonts.ts
│  │     ├─ initUpdates.ts
│  │     └─ initErrorTracking.ts
│  │
│  ├─ features/
│  │  ├─ auth/
│  │  │  ├─ screens/
│  │  │  ├─ components/
│  │  │  ├─ hooks/
│  │  │  ├─ api/
│  │  │  ├─ model/
│  │  │  └─ index.ts
│  │  ├─ tasks/
│  │  │  ├─ screens/
│  │  │  ├─ components/
│  │  │  ├─ hooks/
│  │  │  ├─ api/
│  │  │  ├─ repository/
│  │  │  ├─ model/
│  │  │  └─ index.ts
│  │  ├─ files/
│  │  │  ├─ screens/
│  │  │  ├─ components/
│  │  │  ├─ hooks/
│  │  │  ├─ services/
│  │  │  └─ index.ts
│  │  └─ settings/
│  │     ├─ screens/
│  │     ├─ native-ui/
│  │     └─ index.ts
│  │
│  ├─ shared/
│  │  ├─ ui/
│  │  │  ├─ native/
│  │  │  ├─ primitives/
│  │  │  ├─ forms/
│  │  │  ├─ feedback/
│  │  │  └─ theme/
│  │  ├─ api/
│  │  │  ├─ client.ts
│  │  │  ├─ errors.ts
│  │  │  └─ endpoints.ts
│  │  ├─ config/
│  │  │  ├─ env.ts
│  │  │  ├─ constants.ts
│  │  │  └─ featureFlags.ts
│  │  ├─ storage/
│  │  │  ├─ secureStorage.ts
│  │  │  ├─ queryPersistor.ts
│  │  │  └─ fileStorage.ts
│  │  ├─ native/
│  │  │  ├─ battery/
│  │  │  ├─ device-integrity/
│  │  │  └─ haptics/
│  │  ├─ utils/
│  │  └─ testing/
│  │
│  ├─ native/
│  │  ├─ DeviceIntegrityModule.swift
│  │  ├─ DeviceIntegrityModule.kt
│  │  ├─ DeviceIntegrityModule.generated.ts
│  │  └─ DeviceIntegrityModule.ts
│  │
│  └─ widgets/
│     ├─ order-status/
│     │  ├─ OrderStatusWidget.tsx
│     │  ├─ OrderStatusLiveActivity.tsx
│     │  └─ orderStatusWidget.service.ts
│     └─ index.ts
│
├─ app.config.ts
├─ eas.json
├─ metro.config.js
├─ tsconfig.json
├─ package.json
├─ AGENTS.md
└─ README.md

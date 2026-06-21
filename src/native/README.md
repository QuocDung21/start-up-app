# Expo SDK 56 inline modules

Native modules that belong only to this application live here. Expo CLI scans
this directory through `expo.experiments.inlineModules.watchedDirectories`.

Keep each platform pair and its TypeScript interface together:

```text
device-integrity/
├── DeviceIntegrityModule.swift
├── DeviceIntegrityModule.kt
├── DeviceIntegrityModule.generated.ts
└── DeviceIntegrityModule.tsx
```

The Swift/Kotlin filename, native class, and module name must match. Inline
modules are experimental in Expo SDK 56 and require a native rebuild after
changes.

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

`battery/BatteryModule` is the working example in this project. It returns a
normalized battery level from `0` to `1` on iOS and Android. Its TypeScript
wrapper converts that value to a percentage and returns `null` on web or when
the native platform cannot report a battery level. Inline modules are not
available in Expo Go; rebuild and run a development build after native changes.
The iOS Simulator returns a fixed `73%` test value because it does not expose a
real battery level; physical iOS devices continue to use `UIDevice`.

TypeScript definitions are generated from Swift with `npm run native:types`.
`BatteryModule.generated.ts` contains the inferred native declarations and
`BatteryModule.tsx` exposes the generated stable proxy. App-specific conversion
and platform fallback live in `battery.ts` and `battery.web.ts`, so regeneration
is idempotent. Use `npm run native:types:watch` while editing Swift.

`wifi_view/WifiNativeView` demonstrates a cross-platform inline native view.
The module and its `ExpoView` implementation live together in each Swift/Kotlin
file. Type generation creates the React component and its `text` and
`connected` props; `WifiNativeView.web.tsx` provides the web fallback.

`native_button/NativeButton` demonstrates native interaction and events. Its
generated view exposes `title`, `disabled`, and `onPress`; the app-owned wrapper
adds a typed timestamp payload and a matching web implementation.

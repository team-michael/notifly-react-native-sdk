# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.7.1] - 2026-12-30

### Fixed

- Update the Android SDK to `1.28.1` to fix R8 release builds for apps without an SLF4J binding. Apps no longer need a custom rule for `org.slf4j.impl.StaticLoggerBinder`.

## [4.7.0] - 2026-12-18

### Added

- Add `setEventLoggingEnabled(boolean)` to pause and resume custom event uploads while preserving local in-app message evaluation and SDK-generated events. Uploads default to enabled on each app launch. Events tracked while disabled are never replayed.

### Changed

- Update the Android SDK to `1.28.0` and the iOS SDK and push extension to `2.13.0`. Update the [iOS Podfile tags](README.md#ios) and rebuild the app.
- Use the passwordless native initializers while preserving existing React Native initialization calls.

## [4.6.3] - 2026-12-11

### Changed

- Allow initialization with `projectId` and `username` only. The optional `password` field is deprecated. Initialization uses `username` for native compatibility.

## [4.6.2] - 2026-12-03

### Changed

- Update the native Android SDK to `1.25.0` to use the shared KMP popup evaluator.
- Update the iOS SDK and example push extension to `2.10.1` and set the minimum deployment target to iOS 15.0.
- iOS apps must declare the native SDK's GitHub tag in their Podfile. See the [iOS installation instructions](README.md#ios).

## [4.6.1] - 2026-11-26

### Changed

- Update the iOS SDK and example push extension to `2.9.0`. Existing user and device identifiers migrate from UserDefaults to Keychain.

## [4.6.0] - 2026-11-20

### Added

- Add `addInAppMessageEventListener()` to receive native iOS and Android in-app popup events and unsubscribe with `remove()`.

## [4.5.2] - 2026-10-26

### Fixed

- Bump Android SDK to `1.24.3` to fix ad push notification crashes on Android 9 and earlier and in-app message crashes from late WebView callbacks.
- Keep the unsubscribe row visible in expanded image ad notifications on Android.

### Changed

- Android native in-app message button event listeners now run on the main thread.

## [4.5.1] - 2026-09-29

### Fixed

- Bump Android SDK to `1.24.1` to avoid a missing `SocketTimeoutException` class when handling network errors with Ktor 3.

### Changed

- Bump iOS SDK and Push Extension to `2.8.1`, using KMP Core `v0.1.1`.

## [4.5.0] - 2026-09-21

### Changed

- Upgrade Android SDK to `1.24.0` and iOS SDK to `2.8.0` for KMP-based popup personalization and shared user ID handling.
- Inherit five-second suppression of unchanged user-property updates.
- Align package and wrapper versions at `4.5.0` without public API changes.
- Validate release versions and separate stable and prerelease publication channels.

## [4.5.0-alpha.1] - 2026-09-14

### Changed

- Bump Android SDK to 1.24.0-alpha.1 and iOS SDK to 2.8.0-alpha.1, which integrate the shared KMP Core. No React Native API changes are required.
- Publish alpha builds with the npm `alpha` tag and mark GitHub prereleases without promoting them to `latest`.

## [4.4.0] - 2026-09-07

### Fixed

- Bump Android SDK to 1.23.0: include the current local event in count targeting, generate unique event IDs, and reuse retry payloads.
- Bump iOS SDK to 2.7.0: track events before APNs token registration completes.

## [4.3.0] - 2026-09-02

### Fixed

- Bump Android SDK to 1.22.0: derive anonymous Notifly user IDs from the project ID and stable Android device ID instead of a nullable or rotating FCM token.

## [4.2.0] - 2026-06-15

### Changed

- Bump Android SDK to 1.21.0: ad push opt-out ("수신거부") area in expanded notifications.
- Bump iOS SDK to 2.6.0: ad push opt-out ("수신거부") action on notification long-press.

## [4.1.1] - 2026-06-10

### Fixed

- Bump iOS SDK to 2.5.1: fix an APNs → FCM token acquisition ordering race on cold start where the FCM token could be requested before the APNs token was associated, registering a stale/unassociated token and driving repeated token re-acquisition.

## [4.1.0] - 2026-06-02

### Changed

- Bump Android SDK to 1.20.0: real-time campaign sync via SSE channel.
- Bump iOS SDK to 2.5.0: real-time campaign sync via SSE channel.

## [4.0.4] - 2026-05-12

### Fixed

- Bump Android SDK to 1.19.3: fix pending commands remaining queued when `setUserId` is queued before `setUserProperties` on cold start.

## [4.0.3] - 2026-02-26

### Changed

- Bump Android SDK to 1.19.0: support cancellation conditions for in-app message campaigns.
- Bump iOS SDK to 2.3.0: support cancellation conditions for in-app message campaigns.

## [4.0.2] - 2025-12-01

### Changed

- Bump iOS SDK to 2.2.0 that resolves race conditions between APNs/FCM token publisher, promise, and timeout, preventing rare runtime crashes.
- Ensure consistent token state updates during APNs/FCM registration and eliminate duplicate completion paths.

## [4.0.1] - 2025-11-21

### Changed

- Bump Android SDK to 1.18.6 that forces software rendering for in-app message WebView to avoid hardware acceleration issues on Samsung Galaxy S25 Edge device family.

## [4.0.0] - 2025-11-06

### Added
- Support react native new architecture.

## [3.10.1] - 2025-07-16

### Added
- Add `templateName` event params to in_app_message_show

## [3.10.0] - 2025-06-10

### Added

- Force software rendering for in-app message WebView to avoid hardware acceleration issues on Samsung Galaxy S25 device family.
- Add event logs when push notification delivery is not successful.

## [3.9.0] - 2025-04-21

### Added

- Support in-app message template with transparent background.

## [3.8.0] - 2025-04-03

### Added

- Fix Cocoapods minimum deployment target mismatch issue.
- Change iOS deployment targets to 13.0.
- Disable hardware acceleration for NotiflyWebView on Android.
- Added timeout for image loading from FCMBroadcastReceiver on Android.

## [3.7.0] - 2025-01-20

- Add `getNotiflyUserId()` method to get Notifly user ID.

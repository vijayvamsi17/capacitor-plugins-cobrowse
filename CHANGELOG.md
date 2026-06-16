# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-05-21

### Added
- Initial release of Capacitor Cobrowse plugin
- Web platform support with Cobrowse SDK v3 CDN integration
- Android platform support with native Kotlin implementation (API 28+)
- Core methods:
  - `start()`: Initialize SDK with license key
  - `stop()`: Stop the SDK
  - `endSession()`: End current session
  - `setCustomData()`: Set device identification data
  - `clearCustomData()`: Clear custom data
- Event listeners:
  - `sessionLoaded`: Fired when session loads
  - `sessionUpdated`: Fired when session updates
  - `sessionEnded`: Fired when session ends
- Comprehensive error handling with descriptive messages
- Parameter validation for all methods
- TypeScript support with complete type definitions
- Full documentation and usage examples

### Technical Details
- Built with TypeScript
- Uses Capacitor 8.0 plugin architecture
- Web: CDN-based Cobrowse SDK loading
- Android: Native Kotlin implementation with Gradle build system
- Minimum Android API level: 28 (Android 9.0)
- Target Android API level: 34 (Android 14)

### Known Limitations
- iOS support not included (planned for future release)
- Event listeners use basic session detail format
- Requires internet connection for Web platform (CDN)

# Contributing to Capacitor Cobrowse Plugin

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Development Setup

### Prerequisites
- Node.js 16+ and npm
- Java 11+ for Android development
- Android Studio (for Android testing)
- Git

### Local Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Build the TypeScript code:
   ```bash
   npm run build
   ```

4. Verify everything compiles:
   ```bash
   npm run verify
   ```

## Code Style

### TypeScript/Web
- Use TypeScript for all code
- Follow the existing code style
- Run `npm run fmt` to format code
- Run `npm run lint` to check for issues

### Android/Kotlin
- Use Kotlin for Android implementation
- Follow Kotlin style conventions
- Include JavaDoc comments for public methods
- Use proper null safety practices

## Making Changes

1. Create a branch for your feature/fix:
   ```bash
   git checkout -b feature/my-feature
   ```

2. Make your changes and commit:
   ```bash
   git commit -am "Add my feature"
   ```

3. Push to your fork and submit a pull request

## Testing

- Test web implementation in a browser
- Test Android implementation on emulator/device
- Verify error handling with invalid parameters
- Test event listeners

## Building for Release

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Build: `npm run build`
4. Verify: `npm run verify`

## Questions?

Open an issue on GitHub for discussions or questions about contributing.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

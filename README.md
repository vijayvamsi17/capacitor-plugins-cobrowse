# Capacitor Cobrowse Plugin

A Capacitor plugin for integrating the Cobrowse SDK on Web and Android platforms.

## Features

- **Start/Stop SDK**: Initialize and stop the Cobrowse SDK with a license key
- **Custom Data**: Set and clear custom device identification data
- **Session Management**: End sessions and monitor session lifecycle
- **Event Listeners**: Subscribe to session loaded, updated, and ended events
- **Cross-Platform**: Works on both Web and Android

## Installation

```bash
npm install @capacitor-plugins/cobrowse
npx cap sync
```

## Platform Support

| Platform | Supported |
|----------|-----------|
| **Web**  | ✅ Yes    |
| **Android** | ✅ Yes |
| **iOS**  | ❌ No (future) |

## Usage

### Basic Setup

```typescript
import { Cobrowse } from '@capacitor-plugins/cobrowse';

// Start the SDK
try {
  const result = await Cobrowse.start({
    license: 'your-cobrowse-license-key'
  });
  console.log('Session started:', result.sessionId);
} catch (error) {
  console.error('Failed to start Cobrowse:', error);
}
```

### Set Custom Data

```typescript
// Set custom identification data
await Cobrowse.setCustomData({
  customData: {
    userId: 'user-123',
    email: 'user@example.com',
    accountType: 'premium'
  }
});
```

### Listen for Events

```typescript
// Listen for session loaded
const listener = await Cobrowse.addListener('sessionLoaded', (data) => {
  console.log('Session loaded with ID:', data.sessionId);
});

// Clean up when done
listener.remove();
```

### End Session and Stop

```typescript
// End the current session
await Cobrowse.endSession();

// Stop the entire SDK
await Cobrowse.stop();

// Clear custom data
await Cobrowse.clearCustomData();
```

## API Reference

### Methods

#### `start(options: StartOptions): Promise<StartResponse>`

Start the Cobrowse SDK with a license key.

**Parameters:**
- `options.license` (required): Cobrowse license key (string)

**Returns:** Promise with `{ sessionId: string }`

**Errors:**
- Throws if `license` is missing or empty
- Throws if SDK initialization fails

**Example:**
```typescript
const { sessionId } = await Cobrowse.start({ license: 'YOUR_LICENSE' });
```

---

#### `setCustomData(options: CustomDataOptions): Promise<void>`

Set custom identification data on the device.

**Parameters:**
- `options.customData` (required): Key-value map of strings

**Returns:** Promise that resolves when data is set

**Errors:**
- Throws if `customData` is missing or not an object
- Throws if SDK call fails

**Example:**
```typescript
await Cobrowse.setCustomData({
  customData: {
    userId: 'abc123',
    email: 'user@example.com'
  }
});
```

---

#### `clearCustomData(): Promise<void>`

Clear all custom data from the device.

**Returns:** Promise that resolves when data is cleared

**Errors:**
- Throws if SDK call fails

**Example:**
```typescript
await Cobrowse.clearCustomData();
```

---

#### `endSession(): Promise<void>`

End the current Cobrowse session.

**Returns:** Promise that resolves when session ends

**Errors:**
- Throws if SDK call fails

**Example:**
```typescript
await Cobrowse.endSession();
```

---

#### `stop(): Promise<void>`

Stop the entire Cobrowse SDK.

**Returns:** Promise that resolves when SDK stops

**Errors:**
- Throws if SDK call fails

**Example:**
```typescript
await Cobrowse.stop();
```

---

#### `addListener(eventName, callback): Promise<PluginListenerHandle>`

Add a listener for Cobrowse SDK events.

**Parameters:**
- `eventName` (required): Event name - one of:
  - `'sessionLoaded'` - Fired when a session is loaded
  - `'sessionUpdated'` - Fired when session details are updated
  - `'sessionEnded'` - Fired when a session ends
- `callback` (required): Function called with session details

**Returns:** Promise with `{ remove(): Promise<void> }` to unsubscribe

**Errors:**
- Throws if event name is invalid
- Throws if SDK call fails

**Example:**
```typescript
const listener = await Cobrowse.addListener('sessionLoaded', (data) => {
  console.log('Session loaded:', data.sessionId);
  console.log('Status:', data.status);
});

// Later: remove the listener
listener.remove();
```

---

### Events

#### `sessionLoaded`
Fired when a Cobrowse session is successfully loaded.

**Data:**
```typescript
{
  sessionId: string;     // Unique session identifier
  status: 'loaded';      // Event status
}
```

#### `sessionUpdated`
Fired when session details are updated.

**Data:**
```typescript
{
  sessionId: string;      // Unique session identifier
  status: 'updated';      // Event status
}
```

#### `sessionEnded`
Fired when a Cobrowse session ends.

**Data:**
```typescript
{
  sessionId: string;     // Unique session identifier
  status: 'ended';       // Event status
}
```

---

## Android Setup

### Prerequisites

1. Android 9.0 (API 28) or higher
2. Cobrowse account and license key

### Add Permissions (if needed)

The plugin automatically includes necessary permissions via Cobrowse SDK. If you need additional permissions, add them to your `android/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

### Build Configuration

The plugin's `android/build.gradle` includes:
- Cobrowse SDK v3 dependency from Maven
- Java 11 compatibility
- Kotlin configuration

No additional setup is usually required.

---

## Web Setup

### Prerequisites

- Modern browser with JavaScript enabled
- Cobrowse license key

### SDK Loading

The Web implementation automatically:
1. Loads the Cobrowse SDK from the official CDN
2. Handles SDK initialization
3. Manages event listeners

No additional scripts or dependencies needed beyond the plugin.

---

## Troubleshooting

### SDK not starting
- ✅ Verify your license key is correct
- ✅ Check internet connection (CDN access on Web)
- ✅ Check app logs for detailed error messages

### Custom data not setting
- ✅ Ensure SDK is started before setting data
- ✅ Verify customData is an object with string values
- ✅ Check for TypeScript/validation errors

### Events not firing
- ✅ Verify listener was added successfully
- ✅ Check browser/logcat console for errors
- ✅ Ensure session is actually active

### Android build errors
- ✅ Run `npx cap sync` to update Android project
- ✅ Verify minimum SDK is API 28+
- ✅ Clear Android build cache: `cd android && ./gradlew clean`

---

## Documentation

For more information about Cobrowse SDK capabilities, see:
- [Cobrowse Web SDK](https://docs.cobrowse.io/sdk-installation/web)
- [Cobrowse Android SDK](https://docs.cobrowse.io/sdk-installation/android)
- [Cobrowse Features](https://docs.cobrowse.io/sdk-features)

---

## Contributing

Contributions are welcome! Please follow the existing code style and test thoroughly before submitting changes.

---

## License

MIT

---

## Support

For issues with the plugin, open an issue on GitHub.
For issues with Cobrowse SDK itself, refer to [Cobrowse documentation](https://docs.cobrowse.io/).

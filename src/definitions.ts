import type { PluginListenerHandle } from '@capacitor/core';

/**
 * Session details returned by event listeners
 */
export interface SessionDetails {
  sessionId: string;
  status?: string;
  [key: string]: any;
}

/**
 * Standard session event payload returned to listeners
 */
export interface CobrowseSessionResult {
  sessionCode: string;
  isPending: boolean;
  isActive: boolean;
  isEnded: boolean;
  endedReason?: string | null;
  [key: string]: any;
}

/**
 * Custom data object for setting device identification
 */
export interface CustomDataOptions {
  customData: Record<string, string>;
}

/**
 * Start options with license key
 */
export interface StartOptions {
  license: string;
}

/**
 * Start response with session ID
 */
export interface StartResponse {
  sessionId: string;
}

/**
 * Cobrowse Capacitor Plugin Interface
 *
 * This plugin provides integration with the Cobrowse SDK for remote support
 * capabilities on web and native Android platforms.
 */
export interface CobrowsePlugin {
  /**
   * Start the Cobrowse SDK with a license key.
   *
   * Emits 'sessionLoaded', 'sessionUpdated', and 'sessionEnded' events with session details.
   * @param options - Must contain a valid Cobrowse license key
   * @returns Promise that resolves when SDK starts
   * @throws Error if license parameter is missing or SDK initialization fails
   * @example
   * ```typescript
   * await Cobrowse.start({ license: 'your-license-key' });
   * ```
   */
  start(options: StartOptions): Promise<void>;

  /**
   * Add an event listener for session lifecycle events.
   *
   * Supported events:
   * - `sessionLoaded`
   * - `sessionUpdated`
   * - `sessionEnded`
   *
   * @param eventName - The name of the event to subscribe to
   * @param listenerFunc - Callback that receives session event payload
   * @returns Promise that resolves with a listener handle that can remove the listener
   */
  addListener(
    eventName: 'sessionLoaded',
    listenerFunc: (data: CobrowseSessionResult) => void,
  ): Promise<PluginListenerHandle>;

  addListener(
    eventName: 'sessionUpdated',
    listenerFunc: (data: CobrowseSessionResult) => void,
  ): Promise<PluginListenerHandle>;

  addListener(
    eventName: 'sessionEnded',
    listenerFunc: (data: CobrowseSessionResult) => void,
  ): Promise<PluginListenerHandle>;

  addListener(
    eventName: 'sessionConsent',
    listenerFunc: (data: CobrowseSessionResult) => void,
  ): Promise<PluginListenerHandle>;

  /**
   * Set custom data for device identification.
   *
   * @param options - Contains customData as a key-value map of strings
   * @returns Promise that resolves when custom data is set
   * @throws Error if customData parameter is missing or SDK call fails
   * @example
   * ```typescript
   * await Cobrowse.setCustomData({
   *   customData: {
   *     userId: 'user123',
   *     email: 'user@example.com',
   *     plan: 'premium'
   *   }
   * });
   * ```
   */
  setCustomData(options: CustomDataOptions): Promise<void>;

  /**
   * Clear all custom data from the Cobrowse SDK.
   *
   * @returns Promise that resolves when custom data is cleared
   * @throws Error if SDK call fails
   * @example
   * ```typescript
   * await Cobrowse.clearCustomData();
   * ```
   */
  clearCustomData(): Promise<void>;

  /**
   * End the current Cobrowse session.
   *
   * @returns Promise that resolves when session is ended
   * @throws Error if SDK call fails
   * @example
   * ```typescript
   * await Cobrowse.endSession();
   * ```
   */
  endSession(): Promise<void>;

  /**
   * Stop the Cobrowse SDK completely.
   *
   * @returns Promise that resolves when SDK is stopped
   * @throws Error if SDK call fails
   * @example
   * ```typescript
   * await Cobrowse.stop();
   * ```
   */
  stop(): Promise<void>;

  /**
   * Generate a 6-digit session code for use by agents to start a session.
   *
   * Codes expire after approximately 20 minutes; only generate when needed.
   * @returns Promise that resolves with the generated code string
   * @example
   * ```typescript
   * const { code } = await Cobrowse.createSessionCode();
   * console.log('Code:', code);
   * ```
   */
  createSessionCode(): Promise<{ code: string }>;

  /**
   * Submit user consent for screen sharing when prompted by the Cobrowse SDK.
   * @returns Promise that resolves when consent is submitted
   * @throws Error if SDK call fails or consent cannot be submitted
   * @example
   * ```typescript
   * await Cobrowse.submitConsent();
   * ```
   */
  submitConsent({sessionId}: { sessionId: string }): Promise<void>;
}

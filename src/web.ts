import { WebPlugin, PluginListenerHandle } from '@capacitor/core';
import type { CobrowsePlugin, StartOptions, StartResponse, CustomDataOptions, SessionDetails, CobrowseSessionResult } from './definitions';
import CobrowseIO from 'cobrowse-sdk-js';

type Session = NonNullable<typeof CobrowseIO['currentSession']>;


function buildSessionEvent(session: Session): CobrowseSessionResult {
  return {
    sessionCode: session.code() ?? '',
    isPending: session.isPending(),
    isActive: session.isActive(),
    isEnded: session.isEnded(),
    endedReason: session.endedReason(),
  }
};
/**
 * Web implementation of the Cobrowse Capacitor Plugin
 *
 * This implementation uses the npm Cobrowse SDK package
 * and provides all plugin methods for web platforms.
 */
export class CobrowseWeb extends WebPlugin implements CobrowsePlugin {

  /**
   * Start the Cobrowse SDK with a license key
   */
  async start(options: StartOptions): Promise<void> {
    try {
      // Validate license parameter
      if (!options.license || typeof options.license !== 'string') {
        throw new Error('license parameter is required and must be a string');
      }

      // Ensure Cobrowse SDK client is available (client() returns a Promise)
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }

      // Initialize SDK with license
      CobrowseIO.license = options.license;

      // Setup event listeners before starting
      this.setupEventListeners();

      // Setup session control buttons customization
      this.setupSessionControls();

      // Start the SDK
      await CobrowseIO.start();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to start Cobrowse SDK';
      throw new Error(`Start failed: ${errorMessage}`);
    }
  }

  async addListener(
    eventName: 'sessionLoaded' | 'sessionUpdated' | 'sessionEnded' | 'sessionConsent',
    listenerFunc: (data: CobrowseSessionResult) => void,
  ): Promise<PluginListenerHandle> {
    return super.addListener(eventName, listenerFunc);
  }

  /**
   * Setup event listeners on the Cobrowse SDK and emit via Capacitor's notifyListeners
   */
  private setupEventListeners(): void {
    if (CobrowseIO && CobrowseIO.on) {
      // Listen for session loaded event
      CobrowseIO.on('session.loaded', (session: any) => {
        this.notifyListeners('sessionLoaded', buildSessionEvent(session));
      });

      // Listen for session updated event
      CobrowseIO.on('session.updated', (session: any) => {
        this.notifyListeners('sessionUpdated', buildSessionEvent(session));
      });

      // Listen for session ended event
      CobrowseIO.on('session.ended', (session: any) => {
        this.notifyListeners('sessionEnded', buildSessionEvent(session));
      });
    }
  }

  /**
   * Setup session controls customization for showing/hiding active session buttons
   */
  private setupSessionControls(): void {
    // Create a container for session controls
    let controlsContainer: HTMLElement | null = null;

    CobrowseIO.showSessionControls = async () => {
      if (!controlsContainer) {
        // Create the controls container
        controlsContainer = document.createElement('div');
        controlsContainer.id = '__cbio_controls_container';
        controlsContainer.className = '__cbio_ignored';
        controlsContainer.style.position = 'fixed';
        controlsContainer.style.bottom = '20px';
        controlsContainer.style.right = '20px';
        controlsContainer.style.zIndex = '2147483647';
        controlsContainer.style.display = 'flex';
        controlsContainer.style.gap = '10px';

        // Create end session button
        const endButton = document.createElement('button');
        endButton.id = '__cbio_end_session_btn';
        endButton.textContent = 'End Cobrowse';
        endButton.className = '__cbio_ignored';
        endButton.style.fontFamily = 'sans-serif';
        endButton.style.padding = '10px 16px';
        endButton.style.fontSize = '14px';
        endButton.style.color = 'white';
        endButton.style.backgroundColor = '#ff6b6b';
        endButton.style.border = 'none';
        endButton.style.borderRadius = '4px';
        endButton.style.cursor = 'pointer';
        endButton.style.boxShadow = '0px 2px 8px rgba(0, 0, 0, 0.15)';

        endButton.addEventListener('mouseover', () => {
          endButton.style.backgroundColor = '#ff5252';
        });

        endButton.addEventListener('mouseout', () => {
          endButton.style.backgroundColor = '#ff6b6b';
        });

        endButton.addEventListener('click', async () => {
          if (CobrowseIO.currentSession) {
            await CobrowseIO.currentSession.end();
          }
        });

        controlsContainer.appendChild(endButton);
        document.body.appendChild(controlsContainer);
      } else {
        controlsContainer.style.display = 'flex';
      }
    };

    CobrowseIO.hideSessionControls = async () => {
      if (controlsContainer) {
        controlsContainer.style.display = 'none';
      }
    };
  }

  /**
   * Set custom data on the Cobrowse SDK
   */
  async setCustomData(options: CustomDataOptions): Promise<void> {
    try {
      // Validate customData parameter
      if (!options.customData || typeof options.customData !== 'object' || options.customData === null) {
        throw new Error('customData parameter is required and must be an object');
      }

      // Ensure Cobrowse SDK client is available
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }

      // Set custom data on SDK
      CobrowseIO.customData = options.customData;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to set custom data';
      throw new Error(`Set custom data failed: ${errorMessage}`);
    }
  }

  /**
   * Clear custom data from the Cobrowse SDK
   */
  async clearCustomData(): Promise<void> {
    try {
      // Ensure Cobrowse SDK client is available
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }

      // Clear custom data
      CobrowseIO.customData = {};
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to clear custom data';
      throw new Error(`Clear custom data failed: ${errorMessage}`);
    }
  }

  /**
   * End the current Cobrowse session
   */
  async endSession(): Promise<void> {
    try {
      // Ensure Cobrowse SDK client is available
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }

      // End current session if it exists
      if (CobrowseIO.currentSession && CobrowseIO.currentSession.end) {
        await CobrowseIO.currentSession.end();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to end session';
      throw new Error(`End session failed: ${errorMessage}`);
    }
  }

  /**
   * Stop the Cobrowse SDK
   */
  async stop(): Promise<void> {
    try {
      // Ensure Cobrowse SDK client is available
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }

      // Stop the SDK
      if (CobrowseIO.stop) {
        await CobrowseIO.stop();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to stop SDK';
      throw new Error(`Stop failed: ${errorMessage}`);
    }
  }

  /**
   * Generate a 6-digit session code using the Cobrowse web SDK.
   * Only generate codes when the user requests one as they expire quickly.
   */
  async createSessionCode(): Promise<{ code: string }> {
    try {
      // Ensure Cobrowse SDK client is available
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }

      if (typeof CobrowseIO.createSessionCode === 'function') {
        const code = await CobrowseIO.createSessionCode();
        return { code };
      }

      throw new Error('Cobrowse SDK does not expose createSessionCode');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create session code';
      throw new Error(`createSessionCode failed: ${errorMessage}`);
    }
  }

  async submitConsent({sessionId}: { sessionId: string }): Promise<void> {
    try {
      // Ensure Cobrowse SDK client is available
      try {
        await CobrowseIO.client();
      } catch (e: any) {
        throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to submit consent';
      throw new Error(`submitConsent failed: ${errorMessage}`);
    }
  }
}

// Example usage of the Capacitor Cobrowse Plugin

import { Cobrowse } from '@capacitor-plugins/cobrowse';

// Initialize the plugin
async function initializeCobrowse() {
  try {
    // 1. Start the SDK with your license key
    const result = await Cobrowse.start({
      license: 'YOUR_COBROWSE_LICENSE_KEY',
    });
    console.log('✓ Cobrowse SDK started with session:', result.sessionId);

    // 2. Add event listeners before setting up is complete
    const sessionLoadedListener = await Cobrowse.addListener(
      'sessionLoaded',
      (data) => {
        console.log('✓ Session loaded:', data.sessionId);
      },
    );

    const sessionUpdatedListener = await Cobrowse.addListener(
      'sessionUpdated',
      (data) => {
        console.log('✓ Session updated:', data.sessionId);
      },
    );

    const sessionEndedListener = await Cobrowse.addListener(
      'sessionEnded',
      (data) => {
        console.log('✓ Session ended:', data.sessionId);
      },
    );

    return {
      sessionLoadedListener,
      sessionUpdatedListener,
      sessionEndedListener,
    };
  } catch (error) {
    console.error('✗ Error initializing Cobrowse:', error);
    throw error;
  }
}

// Set custom data for the device
async function setupDeviceData() {
  try {
    await Cobrowse.setCustomData({
      customData: {
        userId: 'user-123',
        email: 'user@example.com',
        accountTier: 'premium',
        registeredAt: new Date().toISOString(),
      },
    });
    console.log('✓ Custom data set successfully');
  } catch (error) {
    console.error('✗ Error setting custom data:', error);
    throw error;
  }
}

// Update custom data
async function updateDeviceData() {
  try {
    await Cobrowse.setCustomData({
      customData: {
        userId: 'user-123',
        email: 'newemail@example.com',
        accountTier: 'enterprise',
        lastActivity: new Date().toISOString(),
      },
    });
    console.log('✓ Custom data updated successfully');
  } catch (error) {
    console.error('✗ Error updating custom data:', error);
    throw error;
  }
}

// Clear custom data
async function clearDeviceData() {
  try {
    await Cobrowse.clearCustomData();
    console.log('✓ Custom data cleared successfully');
  } catch (error) {
    console.error('✗ Error clearing custom data:', error);
    throw error;
  }
}

// End current session
async function endCurrentSession() {
  try {
    await Cobrowse.endSession();
    console.log('✓ Session ended successfully');
  } catch (error) {
    console.error('✗ Error ending session:', error);
    throw error;
  }
}

// Stop the entire SDK
async function stopCobrowse() {
  try {
    await Cobrowse.stop();
    console.log('✓ Cobrowse SDK stopped successfully');
  } catch (error) {
    console.error('✗ Error stopping Cobrowse:', error);
    throw error;
  }
}

// Clean up listeners
async function cleanupListeners(listeners: any) {
  try {
    if (listeners.sessionLoadedListener) {
      await listeners.sessionLoadedListener.remove();
    }
    if (listeners.sessionUpdatedListener) {
      await listeners.sessionUpdatedListener.remove();
    }
    if (listeners.sessionEndedListener) {
      await listeners.sessionEndedListener.remove();
    }
    console.log('✓ Event listeners cleaned up');
  } catch (error) {
    console.error('✗ Error cleaning up listeners:', error);
  }
}

// Complete workflow example
async function exampleWorkflow() {
  console.log('=== Cobrowse Plugin Example ===\n');

  try {
    // Initialize
    console.log('1. Initializing Cobrowse...');
    const listeners = await initializeCobrowse();
    console.log();

    // Set initial data
    console.log('2. Setting initial custom data...');
    await setupDeviceData();
    console.log();

    // Wait a bit to simulate activity
    console.log('3. Simulating app activity for 2 seconds...');
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log();

    // Update data
    console.log('4. Updating custom data...');
    await updateDeviceData();
    console.log();

    // End session
    console.log('5. Ending session...');
    await endCurrentSession();
    console.log();

    // Clear data
    console.log('6. Clearing custom data...');
    await clearDeviceData();
    console.log();

    // Stop SDK
    console.log('7. Stopping Cobrowse SDK...');
    await stopCobrowse();
    console.log();

    // Cleanup
    console.log('8. Cleaning up...');
    await cleanupListeners(listeners);
    console.log();

    console.log('=== Example Complete ===');
  } catch (error) {
    console.error('Example failed:', error);
  }
}

// Export for use in your application
export {
  initializeCobrowse,
  setupDeviceData,
  updateDeviceData,
  clearDeviceData,
  endCurrentSession,
  stopCobrowse,
  cleanupListeners,
  exampleWorkflow,
};

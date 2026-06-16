 # Acceptance Criteria
 The following Cobrowse SDK v3 capabilities are made via a custom capacitor plugin and implemented for web and android platforms using capacitor 8.

 ## Start
 - Documentation: [Web](https://docs.cobrowse.io/sdk-installation/web#npm) [Android](https://docs.cobrowse.io/sdk-installation/android).
 - Parameters
    -   license (string): Cobrowse license key
- Implementation Details
    - Require license parameter and reject the plugin call with appropriate error message if missing.
    - If an error is raised while calling the cobrowse SDK reject the plugin call with appropriate error message.


## Set Custom Data
- [Documentation](https://docs.cobrowse.io/sdk-features/identify-your-devices)
- Parameters
    - customData (Record<string, string>): A key/value map of custom data
- Implementation Details
    - Require customData parameter and reject the plugin call with separate error message if missing.
    - Set the customData on the Cobrowse SDK.

## Clear Custom Data
- [Documentation](https://docs.cobrowse.io/sdk-features/identify-your-devices)
- Parameters
    - None
- Implementation Details
    - Clear the customData on the Cobrowse SDK

## End Session
- [Documentation](https://docs.cobrowse.io/sdk-features/advanced-features/starting-and-stopping-the-sdk#stopping-the-sdks)
- Parameters
    - None
- Implementation Details
    - Call the end() method on the currentSession in the CObrowse SDK.
    - If an error is raised while calling the cobrowse SDK reject the plugin call with appropriate error message.

## Stop
- [Documentation](https://docs.cobrowse.io/sdk-features/advanced-features/starting-and-stopping-the-sdk#stopping-the-sdks)
- Parameters
    - None
- Implementation Details
    - Call the stop() method on the currentSession in the CObrowse SDK.
    - If an error is raised while calling the cobrowse SDK reject the plugin call with appropriate error message.

## Event Listners
- [Documentation](https://docs.cobrowse.io/sdk-features/listening-for-events)
- Implementation Details
    - When sessionLoaded event is fired on the Cobrowse SDK notify listners by sebding session details.
    - When sessionUpdated event is fired on the Cobrowse SDK notify listners by sebding session details.
    - When sessionEnded event is fired on the Cobrowse SDK notify listners by sebding session details.
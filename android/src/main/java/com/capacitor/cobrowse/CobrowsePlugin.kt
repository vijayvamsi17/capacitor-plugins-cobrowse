package com.capacitor.cobrowse

import android.app.Activity
import android.graphics.Color
import android.util.Log
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.FrameLayout
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import io.cobrowse.CobrowseIO
import io.cobrowse.Session

/**
 * Capacitor plugin for Cobrowse SDK integration on Android.
 *
 * This plugin provides methods to:
 * - Start and stop the Cobrowse SDK
 * - Manage custom device identification data
 * - End sessions and listen for SDK events
 *
 * @author Capacitor Community
 * @version 1.0.0
 */
@CapacitorPlugin(name = "Cobrowse")
class CobrowsePlugin : Plugin(), CobrowseIO.Delegate, CobrowseIO.SessionLoadDelegate, CobrowseIO.SessionRequestDelegate {
  private val TAG = "CobrowsePlugin"
  private var controlsContainer: FrameLayout? = null

  private fun buildSessionEvent(session: Session): JSObject {
    val eventData = JSObject()
    try {
      eventData.put("sessionCode", session.code() ?: "")
    } catch (e: Exception) {
      eventData.put("sessionCode", "")
    }
    try {
      eventData.put("isPending", session.isPending())
    } catch (e: Exception) {
      eventData.put("isPending", false)
    }
    try {
      eventData.put("isActive", session.isActive())
    } catch (e: Exception) {
      eventData.put("isActive", false)
    }
    try {
      eventData.put("isEnded", session.isEnded())
    } catch (e: Exception) {
      eventData.put("isEnded", false)
    }
    try {
      eventData.put("endedReason", session.endedReason())
    } catch (e: Exception) {
      eventData.put("endedReason", null)
    }

    try {
      eventData.put("sessionId", session.id())
    } catch (e: Exception) {
      eventData.put("sessionId", null)
    }
    return eventData
  }

  /**
   * Start the Cobrowse SDK with a license key.
   *
   * Required parameters:
   * - license (string): Cobrowse license key
   *
   * Emits 'sessionLoaded', 'sessionUpdated', and 'sessionEnded' events with session details.
   * On failure, rejects with error message.
   */
  @PluginMethod
  fun start(call: PluginCall) {
    val license = call.getString("license")
    if (license.isNullOrBlank()) {
      call.reject("license parameter cannot be empty")
      return
    }
    runOnUiThread {
      try {
        // Initialize Cobrowse SDK
        CobrowseIO.instance().license(license)
        CobrowseIO.instance().setDelegate(this)

        // Start the SDK (this will trigger session load/update callbacks)
        CobrowseIO.instance().start()

        call.resolve()
        Log.d(TAG, "Cobrowse SDK started successfully")
      } catch (e: Exception) {
        Log.e(TAG, "Failed to start Cobrowse SDK", e)
        call.reject("Start failed: ${e.message}", null, e)
      }
    }
  }

  /**
   * Stop the Cobrowse SDK completely.
   *
   * On success, resolves with no data.
   * On failure, rejects with error message.
   */
  @PluginMethod
  fun stop(call: PluginCall) {
    runOnUiThread {
      try {
        // Stop the SDK
        CobrowseIO.instance().stop()

        call.resolve()
        Log.d(TAG, "Cobrowse SDK stopped successfully")
      } catch (e: Exception) {
        Log.e(TAG, "Failed to stop Cobrowse SDK", e)
        call.reject("Stop failed: ${e.message}", null, e)
      }
    }
  }

  /**
   * Set custom data for device identification.
   *
   * Required parameters:
   * - customData (object): Key-value map of strings for custom data
   *
   * On success, resolves with no data.
   * On failure, rejects with error message.
   */
  @PluginMethod
  fun setCustomData(call: PluginCall) {
    runOnUiThread {
      try {
        // Validate customData parameter
        if (!call.getData().has("customData")) {
          call.reject("customData parameter is required")
        }

        val customData = call.getObject("customData")
        if (customData == null || customData.length() == 0) {
          call.reject("customData parameter cannot be empty")
        }

        // Convert JSObject to HashMap for Cobrowse SDK
        val dataMap = mutableMapOf<String, String>()
        val keys = customData.keys()
        while (keys.hasNext()) {
          val key = keys.next()
          val value = customData.opt(key)
          if (value != null) {
            dataMap[key] = value.toString()
          }
        }

        // Set custom data on SDK
        CobrowseIO.instance().customData(dataMap)

        call.resolve()
        Log.d(TAG, "Custom data set successfully with ${dataMap.size} entries")
      } catch (e: Exception) {
        Log.e(TAG, "Failed to set custom data", e)
        call.reject("Set custom data failed: ${e.message}", null, e)
      }
    }
  }

  /**
   * Clear all custom data from the Cobrowse SDK.
   *
   * On success, resolves with no data.
   * On failure, rejects with error message.
   */
  @PluginMethod
  fun clearCustomData(call: PluginCall) {
    runOnUiThread {
      try {
        // Clear custom data
        CobrowseIO.instance().customData(emptyMap())

        call.resolve()
        Log.d(TAG, "Custom data cleared successfully")
      } catch (e: Exception) {
        Log.e(TAG, "Failed to clear custom data", e)
        call.reject("Clear custom data failed: ${e.message}", null, e)
      }
    }
  }

  /**
   * End the current Cobrowse session.
   *
   * On success, resolves with no data.
   * On failure, rejects with error message.
   */
  @PluginMethod
  fun endSession(call: PluginCall) {
    runOnUiThread {
      try {
        // End current session if it exists
        if (CobrowseIO.instance().currentSession() != null) {
            CobrowseIO.instance().currentSession()?.end { error, session ->
                if (error != null) {
                    Log.w(TAG, "Failed to create session code: ${error.message}")
                    call.reject("Failed to create code: ${error.message}")
                }
            }
        }
        // Hide any session controls when ending
        hideSessionControls()
        call.resolve()
        Log.d(TAG, "Session ended successfully")
      } catch (e: Exception) {
        Log.e(TAG, "Failed to end session", e)
        call.reject("End session failed: ${e.message}", null, e)
      }
    }
  }

  /**
   * Create a 6-digit session code via the Cobrowse Android SDK.
   * Resolves with an object containing the `code` string.
   */
  @PluginMethod
  fun createSessionCode(call: PluginCall) {
    runOnUiThread {
      try {
        // Request a session/code from the Cobrowse SDK
        CobrowseIO.instance().createSession { err, session ->
          if (err != null) {
            Log.w(TAG, "Failed to create session code: ${err.message}")
            call.reject("Failed to create code: ${err.message}")
          }

          if (session != null) {
            val code = session.code()
            val ret = JSObject()
            ret.put("code", code)
            call.resolve(ret)
            Log.d(TAG, "Created session code: $code")
          } else {
            call.reject("Failed to create code: unknown error")
          }
        }
      } catch (e: Exception) {
        Log.e(TAG, "Create session failed", e)
        call.reject("Create session failed: ${e.message}", null, e)
      }
    }

  }

  @PluginMethod
  fun submitConsent(call: PluginCall) {
    val sessionId = call.getString("sessionId")
    if (sessionId.isNullOrBlank()) {
      call.reject("sessionId parameter cannot be empty")
      return
    }

    runOnUiThread {
      try {
        CobrowseIO.instance().getSession(sessionId) { err, session ->
            session?.activate { err, session ->
                call.resolve()
            }
        }
      } catch (e: Exception) {
        Log.e(TAG, "Consent session failed", e)
        call.reject("Sonsent session failed: ${e.message}", null, e)
      }
    }
  }

  override fun sessionDidUpdate(session: Session) {
    try {
      val eventData = buildSessionEvent(session)
      val sessionCode = eventData.getString("sessionCode") ?: "unknown"
      Log.d(TAG, "Session updated event: $sessionCode")
      notifyListeners("sessionUpdated", eventData)
      // Show session controls if session is active
      try {
        if (session.isActive()) showSessionControls()
      } catch (e: Exception) {
        Log.w(TAG, "Could not show session controls", e)
      }
    } catch (e: Exception) {
      Log.e(TAG, "Error handling sessionDidUpdate", e)
    }
  }

  override fun sessionDidEnd(session: Session) {
    try {
      val eventData = buildSessionEvent(session)
      val sessionCode = eventData.getString("sessionCode") ?: "unknown"
      Log.d(TAG, "Session ended event: $sessionCode")
      notifyListeners("sessionEnded", eventData)
      // Hide session controls when session ends
      try {
        hideSessionControls()
      } catch (e: Exception) {
        Log.w(TAG, "Could not hide session controls", e)
      }
    } catch (e: Exception) {
      Log.e(TAG, "Error handling sessionDidEnd", e)
    }
  }

  override fun sessionDidLoad(session: Session) {
    try {
      val eventData = buildSessionEvent(session)
      val sessionCode = eventData.getString("sessionCode") ?: "unknown"
      Log.d(TAG, "Session loaded event: $sessionCode")
      notifyListeners("sessionLoaded", eventData)
      // When a session loads, show controls if active
      try {
        if (session.isActive()) showSessionControls()
      } catch (e: Exception) {
        Log.w(TAG, "Could not show session controls on load", e)
      }
    } catch (e: Exception) {
      Log.e(TAG, "Error handling sessionDidLoad", e)
    }
  }

  override fun handleSessionRequest(currentActivity: Activity?, session: Session) {
    try {
        val eventData = buildSessionEvent(session)
      val sessionCode = eventData.getString("sessionCode") ?: "unknown"
      Log.d(TAG, "Session Consent event: $sessionCode")
      notifyListeners("sessionConsent", eventData)
    } catch (e: Exception) {
      Log.e(TAG, "Error handling sessionConsentRequest", e)
    }
  }

  private fun runOnUiThread(action: () -> Unit) {
    val hostActivity: Activity? = activity
    if (hostActivity != null) {
      hostActivity.runOnUiThread(action)
    } else {
      action()
    }
  }

  private fun showSessionControls() {
    runOnUiThread {
      val hostActivity: Activity? = activity
      if (hostActivity == null) return@runOnUiThread

      if (controlsContainer == null) {
        try {
          val container = FrameLayout(hostActivity)
          val button = Button(hostActivity)
          button.text = "End Screen Share"
          button.setTextColor(Color.WHITE)
          try { button.setBackgroundColor(Color.parseColor("#ff6b6b")) } catch (_: Exception) { button.setBackgroundColor(Color.DKGRAY) }
          button.setPadding(40, 24, 40, 24)

          button.setOnClickListener {
            try {
              CobrowseIO.instance().currentSession()?.end { err, sess ->
                if (err != null) {
                  Log.w(TAG, "Failed to end session from UI: ${err.message}")
                }
              }
            } catch (e: Exception) {
              Log.w(TAG, "Error ending session from UI", e)
            }
            hideSessionControls()
          }

          val params = FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT)
          params.gravity = Gravity.BOTTOM or Gravity.END
          val margin = (16 * hostActivity.resources.displayMetrics.density).toInt()
          params.setMargins(margin, margin, margin, margin)

          container.addView(button, params)

          val decor = hostActivity.window?.decorView as? ViewGroup
          decor?.addView(container)
          controlsContainer = container
        } catch (e: Exception) {
          Log.w(TAG, "Failed to create session controls UI", e)
        }
      } else {
        controlsContainer?.visibility = View.VISIBLE
      }
    }
  }

  private fun hideSessionControls() {
    runOnUiThread {
      try {
        controlsContainer?.visibility = View.GONE
      } catch (e: Exception) {
        Log.w(TAG, "Failed to hide session controls", e)
      }
    }
  }
}

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CobrowseWeb = void 0;
const core_1 = require("@capacitor/core");
const cobrowse_sdk_js_1 = __importDefault(require("cobrowse-sdk-js"));
function buildSessionEvent(session) {
    return {
        sessionCode: session.code() ?? '',
        isPending: session.isPending(),
        isActive: session.isActive(),
        isEnded: session.isEnded(),
        endedReason: session.endedReason(),
    };
}
;
class CobrowseWeb extends core_1.WebPlugin {
    async start(options) {
        try {
            if (!options.license || typeof options.license !== 'string') {
                throw new Error('license parameter is required and must be a string');
            }
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
            cobrowse_sdk_js_1.default.license = options.license;
            this.setupEventListeners();
            this.setupSessionControls();
            await cobrowse_sdk_js_1.default.start();
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to start Cobrowse SDK';
            throw new Error(`Start failed: ${errorMessage}`);
        }
    }
    async addListener(eventName, listenerFunc) {
        return super.addListener(eventName, listenerFunc);
    }
    setupEventListeners() {
        if (cobrowse_sdk_js_1.default && cobrowse_sdk_js_1.default.on) {
            cobrowse_sdk_js_1.default.on('session.loaded', (session) => {
                this.notifyListeners('sessionLoaded', buildSessionEvent(session));
            });
            cobrowse_sdk_js_1.default.on('session.updated', (session) => {
                this.notifyListeners('sessionUpdated', buildSessionEvent(session));
            });
            cobrowse_sdk_js_1.default.on('session.ended', (session) => {
                this.notifyListeners('sessionEnded', buildSessionEvent(session));
            });
        }
    }
    setupSessionControls() {
        let controlsContainer = null;
        cobrowse_sdk_js_1.default.showSessionControls = async () => {
            if (!controlsContainer) {
                controlsContainer = document.createElement('div');
                controlsContainer.id = '__cbio_controls_container';
                controlsContainer.className = '__cbio_ignored';
                controlsContainer.style.position = 'fixed';
                controlsContainer.style.bottom = '20px';
                controlsContainer.style.right = '20px';
                controlsContainer.style.zIndex = '2147483647';
                controlsContainer.style.display = 'flex';
                controlsContainer.style.gap = '10px';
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
                    if (cobrowse_sdk_js_1.default.currentSession) {
                        await cobrowse_sdk_js_1.default.currentSession.end();
                    }
                });
                controlsContainer.appendChild(endButton);
                document.body.appendChild(controlsContainer);
            }
            else {
                controlsContainer.style.display = 'flex';
            }
        };
        cobrowse_sdk_js_1.default.hideSessionControls = async () => {
            if (controlsContainer) {
                controlsContainer.style.display = 'none';
            }
        };
    }
    async setCustomData(options) {
        try {
            if (!options.customData || typeof options.customData !== 'object' || options.customData === null) {
                throw new Error('customData parameter is required and must be an object');
            }
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
            cobrowse_sdk_js_1.default.customData = options.customData;
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to set custom data';
            throw new Error(`Set custom data failed: ${errorMessage}`);
        }
    }
    async clearCustomData() {
        try {
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
            cobrowse_sdk_js_1.default.customData = {};
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to clear custom data';
            throw new Error(`Clear custom data failed: ${errorMessage}`);
        }
    }
    async endSession() {
        try {
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
            if (cobrowse_sdk_js_1.default.currentSession && cobrowse_sdk_js_1.default.currentSession.end) {
                await cobrowse_sdk_js_1.default.currentSession.end();
            }
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to end session';
            throw new Error(`End session failed: ${errorMessage}`);
        }
    }
    async stop() {
        try {
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
            if (cobrowse_sdk_js_1.default.stop) {
                await cobrowse_sdk_js_1.default.stop();
            }
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to stop SDK';
            throw new Error(`Stop failed: ${errorMessage}`);
        }
    }
    async createSessionCode() {
        try {
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
            if (typeof cobrowse_sdk_js_1.default.createSessionCode === 'function') {
                const code = await cobrowse_sdk_js_1.default.createSessionCode();
                return { code };
            }
            throw new Error('Cobrowse SDK does not expose createSessionCode');
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to create session code';
            throw new Error(`createSessionCode failed: ${errorMessage}`);
        }
    }
    async submitConsent({ sessionId }) {
        try {
            try {
                await cobrowse_sdk_js_1.default.client();
            }
            catch (e) {
                throw new Error(`Cobrowse SDK is not available: ${e?.message ?? e}`);
            }
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to submit consent';
            throw new Error(`submitConsent failed: ${errorMessage}`);
        }
    }
}
exports.CobrowseWeb = CobrowseWeb;

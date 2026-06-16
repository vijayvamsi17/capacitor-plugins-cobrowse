import type { PluginListenerHandle } from '@capacitor/core';
export interface SessionDetails {
    sessionId: string;
    status?: string;
    [key: string]: any;
}
export interface CobrowseSessionResult {
    sessionCode: string;
    isPending: boolean;
    isActive: boolean;
    isEnded: boolean;
    endedReason?: string | null;
    [key: string]: any;
}
export interface CustomDataOptions {
    customData: Record<string, string>;
}
export interface StartOptions {
    license: string;
}
export interface StartResponse {
    sessionId: string;
}
export interface CobrowsePlugin {
    start(options: StartOptions): Promise<void>;
    addListener(eventName: 'sessionLoaded', listenerFunc: (data: CobrowseSessionResult) => void): Promise<PluginListenerHandle>;
    addListener(eventName: 'sessionUpdated', listenerFunc: (data: CobrowseSessionResult) => void): Promise<PluginListenerHandle>;
    addListener(eventName: 'sessionEnded', listenerFunc: (data: CobrowseSessionResult) => void): Promise<PluginListenerHandle>;
    addListener(eventName: 'sessionConsent', listenerFunc: (data: CobrowseSessionResult) => void): Promise<PluginListenerHandle>;
    setCustomData(options: CustomDataOptions): Promise<void>;
    clearCustomData(): Promise<void>;
    endSession(): Promise<void>;
    stop(): Promise<void>;
    createSessionCode(): Promise<{
        code: string;
    }>;
    submitConsent({ sessionId }: {
        sessionId: string;
    }): Promise<void>;
}
//# sourceMappingURL=definitions.d.ts.map
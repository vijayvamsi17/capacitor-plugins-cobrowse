import { WebPlugin, PluginListenerHandle } from '@capacitor/core';
import type { CobrowsePlugin, StartOptions, CustomDataOptions, CobrowseSessionResult } from './definitions';
export declare class CobrowseWeb extends WebPlugin implements CobrowsePlugin {
    start(options: StartOptions): Promise<void>;
    addListener(eventName: 'sessionLoaded' | 'sessionUpdated' | 'sessionEnded' | 'sessionConsent', listenerFunc: (data: CobrowseSessionResult) => void): Promise<PluginListenerHandle>;
    private setupEventListeners;
    private setupSessionControls;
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
//# sourceMappingURL=web.d.ts.map
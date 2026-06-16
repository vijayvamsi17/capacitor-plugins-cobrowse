import { registerPlugin } from '@capacitor/core';
import type { CobrowsePlugin } from './definitions';
import { CobrowseWeb } from './web';

const Cobrowse = registerPlugin<CobrowsePlugin>('Cobrowse', {
  web: () => new CobrowseWeb(),
});

export * from './definitions';
export { Cobrowse };

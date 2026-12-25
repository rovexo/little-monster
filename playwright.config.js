import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    workers: 5,
    use: { channel: 'chrome', viewport: { width: 1280, height: 860 } },
});

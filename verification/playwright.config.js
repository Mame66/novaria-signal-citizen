import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: '.',
    timeout: 30000,
    outputDir: 'test-results',
    use: {
        channel: process.env.PW_NAVIGATEUR || undefined,
        screenshot: 'only-on-failure',
    },
});
// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');
// Add this line to import the 'path' module
const path = require('path'); 

// Define the path to the auth file explicitly
const authFile = path.join(__dirname, 'playwright/.auth/user.json');

module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  
  /* Shared settings for all the projects below. */
 use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    
    // Add this launchOptions block!
    launchOptions: {
      slowMo: 2000, // Slows down every single Playwright action by 1 second (1000ms)
    },

    headless: false
  },

  /* Configure projects for major browsers */
  projects: [
    // 1. This is the setup project that logs in once
    {
      name: 'setup',
      testMatch: /.*\.setup\.js/,
    },

    // 2. Main browser projects that reuse the saved login state
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        // Use the explicit path here!
        storageState: authFile, 
      },
      dependencies: ['setup'], 
    },

    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        storageState: authFile,
      },
      dependencies: ['setup'],
    },

    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        storageState: authFile,
      },
      dependencies: ['setup'],
    },
  ],
});
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    // the Express server serves the built React app on port 3000
    // to test the live site instead, run: npx cypress run --config baseUrl=https://YOUR-SITE.onrender.com
    baseUrl: 'http://localhost:3000',
    supportFile: false,
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
  },
  // records an .mp4 of every test run in cypress/videos
  video: true,
  screenshotOnRunFailure: true,
})

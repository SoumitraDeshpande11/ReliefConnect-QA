const { defineConfig } = require('cypress')

module.exports = defineConfig({
  viewportWidth: 1366,
  viewportHeight: 900,
  video: true,
  videosFolder: '../reports/cypress/videos',
  screenshotsFolder: '../reports/cypress/screenshots',
  reporter: 'junit',
  reporterOptions: {
    mochaFile: '../reports/cypress/results.xml',
  },
  e2e: {
    baseUrl: 'http://localhost:3000',
    supportFile: false,
  },
})

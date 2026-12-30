module.exports = {
  retries: 1,
  reporter: [
    ['junit', { includeRetries: true, outputFile: 'results.xml' }],
    ['json', { outputFile: 'results.json' }],
  ],
};

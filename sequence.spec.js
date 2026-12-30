const { test } = require('@playwright/test');

test.describe.configure({ mode: 'serial' });

test('sign in', ({}, testInfo) => {
  if (testInfo.retry)
    throw new TypeError('sign in failed');
  console.log('signed in');
});

test('edit', async () => {
  await new Promise(resolve => setTimeout(resolve, 50));
  console.log('edited document');
});

test('save', () => {
  throw new Error('save failed');
});

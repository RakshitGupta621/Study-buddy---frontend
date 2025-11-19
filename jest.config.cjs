module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest', // Use Babel for transforming JS/TS files
  },
  setupFilesAfterEnv: ['<rootDir>/setupTests.ts'], // Ensure setupTests.ts is included
};
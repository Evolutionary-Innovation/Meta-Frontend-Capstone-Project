module.exports = {
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/test/setup.cjs'],
  moduleNameMapper: {
    '\\.(css|svg|webp|jpe?g)$': '<rootDir>/test/fileMock.cjs',
  },
  testMatch: ['<rootDir>/src/**/*.test.jsx'],
}

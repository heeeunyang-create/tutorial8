module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  
  roots: ['<rootDir>/src'],
  
  testMatch: [
    '**/__tests__/**/*.ts',
    '**/*.test.ts',
    '**/*.spec.ts'
  ],
  
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.test.ts',
    '!src/**/*.spec.ts',
    '!src/**/__tests__/**',
    '!**/node_modules/**'
  ],
  
  coverageReporters: ['text', 'text-summary', 'html', 'lcov'],
  
  coverageDirectory: 'coverage',
  
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  },
  
  verbose: true,
  
  transform: {
    '^.+\\.ts$': 'ts-jest'
  },
  
  moduleFileExtensions: ['ts', 'js', 'json', 'node']
};

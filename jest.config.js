module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  moduleNameMapper: {
    '^@/shered/(.*)$': '<rootDir>/src/app/shared/$1',
    '^@/core/(.*)$': '<rootDir>/src/app/core/$1',
    '^@/features/(.*)$': '<rootDir>/src/app/features/$1',

  }
};

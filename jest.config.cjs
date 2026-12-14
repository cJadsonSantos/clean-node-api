/** @type {import('jest').Config} */
module.exports = {
  roots: ["<rootDir>/src"],
  collectCoverage: ["<rootDir>/src/**/*.ts"],
  coverageDirectory: "coverage",
  testEnvironment: "node",
  transform: {
    ".+\\.ts$": "ts-jest",
  },
};

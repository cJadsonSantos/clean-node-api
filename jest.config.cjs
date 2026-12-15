/** @type {import('jest').Config} */
module.exports = {
  roots: ["<rootDir>"],
  collectCoverage: true,
  collectCoverageFrom: ["<rootDir>/**/*.ts", "!<rootDir>/**/*.spec.ts"],
  coverageDirectory: "coverage",
  testEnvironment: "node",
  testMatch: ["**/*.spec.ts"],
  transform: {
    ".+\\.ts$": "ts-jest",
  },
};

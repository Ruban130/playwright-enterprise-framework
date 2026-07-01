import dotenv from 'dotenv';

dotenv.config();

/**
 * Environment configuration loader
 * Provides type-safe access to environment variables
 */
export const environment = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  credentials: {
    validUsername: process.env.VALID_USERNAME || 'standard_user',
    validPassword: process.env.VALID_PASSWORD || 'secret_sauce',
    lockedOutUser: process.env.LOCKED_OUT_USER || 'locked_out_user',
    problemUser: process.env.PROBLEM_USER || 'problem_user',
    invalidUsername: process.env.INVALID_USERNAME || 'invalid_user',
    invalidPassword: process.env.INVALID_PASSWORD || 'wrong_password',
  },
  execution: {
    headed: process.env.HEADED === 'true',
    browser: process.env.BROWSER || 'chromium',
    workers: parseInt(process.env.WORKERS || '4', 10),
    timeout: parseInt(process.env.TIMEOUT || '30000', 10),
    retry: parseInt(process.env.RETRY || '2', 10),
  },
  logging: {
    logLevel: process.env.LOG_LEVEL || 'INFO',
    excludeLogs: process.env.EXCLUDE_LOGS === 'true',
  },
};

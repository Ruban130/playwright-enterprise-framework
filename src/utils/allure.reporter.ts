/**
 * Allure reporter configuration
 * Provides allure-specific decorators and utilities
 */

export const allure = {
  /**
   * Mark test with story
   */
  story: (storyName: string) => {
    return `@story-${storyName}`;
  },

  /**
   * Mark test with feature
   */
  feature: (featureName: string) => {
    return `@feature-${featureName}`;
  },

  /**
   * Mark test with severity
   */
  severity: (severity: 'blocker' | 'critical' | 'normal' | 'minor' | 'trivial') => {
    return `@severity-${severity}`;
  },
};

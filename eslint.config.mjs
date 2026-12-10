import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextVitals,
  {
    files: [
      'src/app/*/cookie-settings/CookieSettingsClient.tsx',
      'src/components/ThemeToggle.tsx',
    ],
    rules: {
      // These components read browser-only preferences after hydration.
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
];

export default eslintConfig;

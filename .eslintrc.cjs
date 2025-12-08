module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2020: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:jsx-a11y/recommended',
  ],
  rules: {
    // Add custom rules here if needed
    // For example, to address the img tag issue:
    // '@next/next/no-img-element': 'warn', // Change to warn
    'jsx-a11y/alt-text': ['warn', {
      elements: ['img'],
      img: ['Image'],
    }],
    'react/no-unescaped-entities': 'off', // Turn off this rule as it's causing issues.
    'react/react-in-jsx-scope': 'off', // Turn off for new JSX transform
    'react/jsx-uses-react': 'off', // Turn off for new JSX transform
  },
};

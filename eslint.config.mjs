import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'node_modules/**/*',
      '.next/**/*',
      'dist/**/*',
      'out/**/*',
      'public/**/*',
      'src/**/*',
      'server.ts',
    ],
  },
  {
    files: ['**/*.rules', 'DRAFT_firestore.rules', 'firestore.rules'],
    plugins: {
      '@firebase/security-rules': firebaseRulesPlugin,
    },
    languageOptions: {
      parser: firebaseRulesPlugin.parser,
    },
    rules: {
      ...firebaseRulesPlugin.configs['flat/recommended'].rules,
    },
  },
];

import coreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...coreWebVitals,
  {
    // React Compiler advice; this project does not use the compiler.
    rules: {
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
    },
  },
  { ignores: ['.next/**', 'migrations/**', 'payload-types.ts', 'next-env.d.ts', 'app/(payload)/admin/importMap.js'] },
];

export default config;

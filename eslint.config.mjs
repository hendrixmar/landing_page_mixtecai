import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
    { ignores: ['.next/**', 'out/**', 'build/**', 'dist/**', 'dist-ssr/**', '.shared/**', 'next-env.d.ts'] },
    ...compat.extends('next/core-web-vitals', 'next/typescript'),
];

// @ts-check

import { nodeResolve } from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import typescript2 from 'rollup-plugin-typescript2';
import { dts } from 'rollup-plugin-dts';

import pkg from './package.json' with { type: 'json' };

/**
 * Comment with library information to be appended in the generated bundles.
 */
const banner = `/*!
 * ${pkg.name} v${pkg.version}
 * (c) ${pkg.author.name}
 * Released under the ${pkg.license} License.
 */
`;

/**
 * Creates an output options object for Rollup.js.
 * @param {import('rollup').OutputOptions} options
 * @returns {import('rollup').OutputOptions}
 */
function createOutputOptions(options) {
  return {
    banner,
    name: 'idenaSdkJsLite',
    exports: 'named',
    sourcemap: true,
    ...options,
  };
}

const globalsOutput = {
  globals: {
    '@bufbuild/protobuf': 'protobuf',
    '@bufbuild/protobuf/codegenv2': 'codegenv2',
    'bn.js': 'BN',
    'decimal.js': 'Decimal',
  },
};

const external = Object.keys(globalsOutput.globals);

const createTypescriptPlugin = () =>
  typescript2({
    include: ['src/**/*.ts', 'src/**/*.tsx'],
    clean: true,
    useTsconfigDeclarationDir: true,
    tsconfig: './tsconfig.bundle.json',
  });

/**
 * @type {import('rollup').RollupOptions[]}
 */
const options = [
  {
    input: './src/index.ts',
    external: [...external, '@noble/curves/secp256k1', '@noble/hashes/sha3'],
    output: [
      createOutputOptions({
        file: './dist/index.js',
        format: 'commonjs',
      }),
      createOutputOptions({
        file: './dist/index.cjs',
        format: 'commonjs',
      }),
      createOutputOptions({
        file: './dist/index.mjs',
        format: 'esm',
      }),
      createOutputOptions({
        file: './dist/index.esm.js',
        format: 'esm',
      }),
    ],
    plugins: [createTypescriptPlugin()],
  },
  {
    // The noble packages have no build that sets a global, so the UMD files include them.
    input: './src/index.ts',
    external,
    output: [
      createOutputOptions({
        file: './dist/index.umd.js',
        format: 'umd',
        ...globalsOutput,
      }),
      createOutputOptions({
        file: './dist/index.umd.min.js',
        format: 'umd',
        plugins: [terser()],
        ...globalsOutput,
      }),
    ],
    plugins: [nodeResolve({ browser: true }), createTypescriptPlugin()],
  },
  {
    input: './types/index.d.ts',
    output: {
      file: 'dist/index.d.ts',
    },
    plugins: [dts()],
  },
];

export default options;

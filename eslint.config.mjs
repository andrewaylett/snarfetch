/*
 * Copyright 2026 Andrew Aylett
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { defineConfig, globalIgnores } from 'eslint/config';
import andrewaylett from 'eslint-config-andrewaylett';

export default defineConfig([
    globalIgnores(['**/dist', '**/build']),
    { files: ['**/*.ts', '**/*.js', '**/*.mjs'] },
    {
        languageOptions: {
            parserOptions: {
                projectService: {
                    allowDefaultProject: ['*.js', '*.mjs'],
                },
            },
        },
    },
    andrewaylett.configs.recommendedWithJestWithTypes,
    {
        rules: {
            'unicorn/prevent-abbreviations': 'off',
            'unicorn/consistent-function-scoping': 'off',
            // toSorted() is ES2023, and we target ES2022.
            'unicorn/no-array-sort': 'off',
            // node-fetch's Response has no static json().
            'unicorn/prefer-response-static-json': 'off',
            // Status getters sit alongside computed ones on the same interface.
            '@typescript-eslint/class-literal-property-style': 'off',
        },
    },
]);

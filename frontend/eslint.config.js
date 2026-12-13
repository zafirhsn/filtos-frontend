import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
      },
    },
    // The same rules the old package.json eslintConfig turned off
    rules: {
      'no-cond-assign': 0,
      'no-prototype-builtins': 0,
      'no-useless-escape': 0,
      'no-unused-vars': 0,
      'no-undef': 0,
      'vue/multi-word-component-names': 0,
    },
  },
]

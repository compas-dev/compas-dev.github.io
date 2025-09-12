// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import vue from 'eslint-plugin-vue'

export default withNuxt({
  files: ['**/*.vue'],
  plugins: {
    vue,
  },
  rules: {
    'vue/html-self-closing': ['error', {
      html: {
        void: 'always',
        normal: 'never',
        component: 'always', // enforce self-closing on custom components like <v-img />
      },
      svg: 'always',
      math: 'always',
    }],
    'vue/no-v-html': 'off',
  },
})
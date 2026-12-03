import recommended from '@beyonk/eslint-config/recommended'
import svelte from '@beyonk/eslint-config/svelte'
import svelteConfig from './svelte.config.js'

export default [
  { ignores: [ 'dist/' ] },
  ...recommended,
  ...svelte(svelteConfig)
]

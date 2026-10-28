const config = require('@github/prettier-config')

module.exports = {
  ...config,
  proseWrap: 'never',
  embeddedLanguageFormatting: 'off',
  overrides: [
    {
      files: ['content/**/*.mdx'],
      printWidth: 99999,
    },
  ],
}

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=.prettierrc.js

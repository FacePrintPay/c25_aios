module.exports = {
  ...require('../../../scripts/template-oss'),
  workspaceRepo: {
    add: {
      '.github/workflows/update-cli.yml': 'update-cli-yml.hbs',
    },
  },
  allowPaths: ['/releases.json'],
}

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=index.js

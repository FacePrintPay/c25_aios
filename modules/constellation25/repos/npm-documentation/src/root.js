import React from 'react'
import {MDXProvider} from '@mdx-js/react'
import {ThemeProvider} from './theme'
import * as components from './mdx'

const RootElement = ({element}) => (
  <MDXProvider components={components}>
    <ThemeProvider>{element}</ThemeProvider>
  </MDXProvider>
)

export default RootElement

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=root.js

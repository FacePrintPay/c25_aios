import { pipe } from 'wire'
import { src, dist } from './lib/dirs.ts'
import { compile } from './lib/compile.ts'

src.read().then(pipe(compile, dist.write))

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=build.ts

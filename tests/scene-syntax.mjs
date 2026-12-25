import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'

// Chrome parses the complete entry point as ESM before loading any dependencies.
execFileSync(process.execPath,['--input-type=module','--check'],{
 input:readFileSync(new URL('../docs/scene.js',import.meta.url)),timeout:10000
})

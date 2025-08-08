import fs from 'fs'
import path from 'path'

const srcDir = path.resolve('src/electron')
const destDir = path.resolve('dist-electron')

fs.rmSync(destDir, { recursive: true, force: true })
fs.mkdirSync(destDir, { recursive: true })

fs.readdirSync(srcDir).forEach(file => {
  fs.copyFileSync(path.join(srcDir, file), path.join(destDir, file))
})

console.log('Electron files copied to dist-electron/')

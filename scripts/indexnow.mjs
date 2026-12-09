// Tells Bing, Yandex and other IndexNow search engines that the site changed.
// Run AFTER deploying: the key file must already be live at the keyLocation URL.
import { readdirSync } from 'node:fs'

const host = 'surajkm24.github.io'
const keyFile = readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('No IndexNow key file found in public/')
const key = keyFile.replace('.txt', '')

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${keyFile}`,
    urlList: [`https://${host}/`],
  }),
})
console.log(res.status, res.statusText, '(200 or 202 means accepted)')

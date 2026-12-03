// A static, locally rendered sculpture: no canvas or GPU required by visitors.
// Run with: node scripts/generate-sculpture.mjs
import { TorusKnotGeometry, Vector3 } from 'three'
import sharp from 'sharp'
import { writeFile } from 'node:fs/promises'

const geometry = new TorusKnotGeometry(1.68, 0.49, 640, 96, 2, 3)
geometry.rotateX(0.55)
geometry.rotateY(-0.4)
geometry.rotateZ(-0.3)
const positions = geometry.attributes.position
const normals = geometry.attributes.normal
const indices = geometry.index
const light = new Vector3(-0.6, 0.8, 1).normalize()
const fillLight = new Vector3(1, -0.25, 0.7).normalize()
const half = light
  .clone()
  .add(new Vector3(0, 0, 1))
  .normalize()
const faces = []
const project = (v) => {
  const scale = 8 / (8 - v.z)
  return [360 + v.x * 102 * scale, 350 - v.y * 102 * scale]
}
for (let i = 0; i < indices.count; i += 3) {
  const ids = [indices.getX(i), indices.getX(i + 1), indices.getX(i + 2)]
  const vertices = ids.map((id) =>
    new Vector3().fromBufferAttribute(positions, id),
  )
  const normal = ids
    .reduce(
      (sum, id) => sum.add(new Vector3().fromBufferAttribute(normals, id)),
      new Vector3(),
    )
    .normalize()
  const center = vertices
    .reduce((sum, v) => sum.add(v), new Vector3())
    .multiplyScalar(1 / 3)
  if (normal.dot(new Vector3(0, 0, 8).sub(center)) < 0) continue
  const diffuse = Math.max(0, normal.dot(light))
  const fill = Math.max(0, normal.dot(fillLight))
  const specular = Math.pow(Math.max(0, normal.dot(half)), 28)
  const rim = Math.pow(1 - Math.max(0, normal.z), 3)
  const brushed = 1
  const rgb = [
    41 + diffuse * 121 + fill * 29 + specular * 100 + rim * 36,
    25 + diffuse * 100 + fill * 17 + specular * 119 + rim * 23,
    76 + diffuse * 137 + fill * 38 + specular * 78 + rim * 46,
  ].map((value) => Math.min(255, Math.round(value * brushed)))
  const color = `rgb(${rgb.join(',')})`
  const points = vertices
    .map((v) =>
      project(v)
        .map((n) => n.toFixed(2))
        .join(','),
    )
    .join(' ')
  faces.push({
    depth: center.z,
    svg: `<polygon points="${points}" fill="${color}" stroke="${color}" stroke-width="0.55" stroke-linejoin="round"/>`,
  })
}
faces.sort((a, b) => a.depth - b.depth)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720">${faces.map((face) => face.svg).join('')}</svg>`
await writeFile(
  'public/curiosity-knot.webp',
  await sharp(Buffer.from(svg), { density: 180 })
    .resize(1200, 1200)
    .webp({ quality: 92, alphaQuality: 100 })
    .toBuffer(),
)
console.log('Created public/curiosity-knot.webp')
const socialBackground = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0b0b0e"/><circle cx="990" cy="320" r="250" fill="none" stroke="#25202e"/><text x="64" y="88" fill="#f1f0f4" font-family="Arial,sans-serif" font-size="25" font-weight="600">Roshan Raj<tspan fill="#b3a3ff">.</tspan></text><text x="64" y="265" fill="#f1f0f4" font-family="Arial,sans-serif" font-size="89" font-weight="600" letter-spacing="-5">Built from</text><text x="64" y="365" fill="#f1f0f4" font-family="Arial,sans-serif" font-size="89" font-weight="600" letter-spacing="-5">curiosity.</text><text x="68" y="428" fill="#a4a3b0" font-family="Arial,sans-serif" font-size="22">Systems. Software. Everything underneath.</text><path d="M64 524H1136" stroke="#28272e"/><text x="64" y="568" fill="#a4a3b0" font-family="Arial,sans-serif" font-size="18">Computer Science at IIT Bhilai</text><text x="934" y="568" fill="#b3a3ff" font-family="Arial,sans-serif" font-size="18">Portfolio / 2027</text></svg>`
await sharp(Buffer.from(socialBackground))
  .composite([
    {
      input: await sharp('public/curiosity-knot.webp')
        .resize(540, 540)
        .png()
        .toBuffer(),
      left: 640,
      top: 0,
    },
  ])
  .png()
  .toFile('src/app/opengraph-image.png')
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#19131f"/><text x="10" y="43" fill="#f1f0f4" font-family="Arial,sans-serif" font-size="39" font-weight="700">r</text><text x="30" y="35" fill="#b3a3ff" font-family="Arial,sans-serif" font-size="39" font-weight="700">r</text><rect x="46" y="45" width="6" height="6" fill="#b3a3ff"/></svg>`
await writeFile('src/app/icon.svg', iconSvg)
const iconPng = await sharp(Buffer.from(iconSvg))
  .resize(32, 32)
  .png()
  .toBuffer()
const icoHeader = Buffer.alloc(22)
icoHeader.writeUInt16LE(1, 2)
icoHeader.writeUInt16LE(1, 4)
icoHeader[6] = 32
icoHeader[7] = 32
icoHeader.writeUInt16LE(1, 10)
icoHeader.writeUInt16LE(32, 12)
icoHeader.writeUInt32LE(iconPng.length, 14)
icoHeader.writeUInt32LE(22, 18)
await writeFile('src/app/favicon.ico', Buffer.concat([icoHeader, iconPng]))
console.log('Created matching social preview and favicon')
geometry.dispose()

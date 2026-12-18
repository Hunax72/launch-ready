/*
 * Writes a title and description into a WebP file as XMP metadata, without
 * touching the picture data. Image search and AI tools that are handed the file
 * on its own (saved, shared, hot-linked) can still tell what it shows.
 */

const escape = (text) => text.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`)

function packet({ title, description, creator }) {
  const alt = (tag, value) =>
    `<${tag}><rdf:Alt><rdf:li xml:lang="x-default">${escape(value)}</rdf:li></rdf:Alt></${tag}>`
  return (
    '<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>' +
    '<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">' +
    '<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/"' +
    ' xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/">' +
    alt('dc:title', title) +
    alt('dc:description', description) +
    alt('Iptc4xmpCore:AltTextAccessibility', description) +
    (creator ? `<dc:publisher><rdf:Bag><rdf:li>${escape(creator)}</rdf:li></rdf:Bag></dc:publisher>` : '') +
    '</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>'
  )
}

function chunk(type, data) {
  const out = Buffer.alloc(8 + data.length + (data.length % 2))
  out.write(type, 0, 'latin1')
  out.writeUInt32LE(data.length, 4)
  data.copy(out, 8)
  return out
}

// The extended header a plain WebP needs before it can carry metadata.
function extendedHeader(type, data) {
  let width
  let height
  let alpha = false
  if (type === 'VP8 ') {
    width = data.readUInt16LE(6) & 0x3fff
    height = data.readUInt16LE(8) & 0x3fff
  } else if (type === 'VP8L') {
    const bits = data.readUInt32LE(1)
    width = (bits & 0x3fff) + 1
    height = ((bits >>> 14) & 0x3fff) + 1
    alpha = Boolean((bits >>> 28) & 1)
  } else return null
  const header = Buffer.alloc(10)
  header[0] = alpha ? 0x10 : 0
  header.writeUIntLE(width - 1, 4, 3)
  header.writeUIntLE(height - 1, 7, 3)
  return header
}

export default function withMetadata(source, info) {
  const file = Buffer.from(source)
  if (file.toString('latin1', 0, 4) !== 'RIFF' || file.toString('latin1', 8, 12) !== 'WEBP') return file

  const chunks = []
  for (let at = 12; at + 8 <= file.length; ) {
    const type = file.toString('latin1', at, at + 4)
    const size = file.readUInt32LE(at + 4)
    chunks.push([type, file.subarray(at + 8, at + 8 + size)])
    at += 8 + size + (size % 2)
  }

  let header = chunks.find(([type]) => type === 'VP8X')?.[1]
  if (header) header = Buffer.from(header)
  else header = extendedHeader(chunks[0]?.[0], chunks[0]?.[1])
  if (!header) return file
  header[0] |= 0x04 // "has XMP"

  const body = Buffer.concat([
    chunk('VP8X', header),
    ...chunks.filter(([type]) => type !== 'VP8X' && type !== 'XMP ').map(([type, data]) => chunk(type, data)),
    chunk('XMP ', Buffer.from(packet(info), 'utf8')),
  ])
  const riff = Buffer.alloc(12)
  riff.write('RIFF', 0, 'latin1')
  riff.writeUInt32LE(body.length + 4, 4)
  riff.write('WEBP', 8, 'latin1')
  return Buffer.concat([riff, body])
}

export interface CidrResult {
  input: string
  ip: string
  prefix: number
  network: string
  broadcast: string
  subnetMask: string
  wildcardMask: string
  firstHost: string
  lastHost: string
  totalAddresses: number
  usableHosts: number
  scope: string
  binaryIp: string
  ciscoAcl: string
}

function intToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.')
}

function toBinaryOctets(num: number): string {
  return [24, 16, 8, 0]
    .map((shift) => ((num >>> shift) & 255).toString(2).padStart(8, '0'))
    .join('.')
}

function classifyScope(ipInt: number): string {
  const o1 = (ipInt >>> 24) & 255
  const o2 = (ipInt >>> 16) & 255
  if (o1 === 10) return 'RFC 1918 Private (10.0.0.0/8)'
  if (o1 === 172 && o2 >= 16 && o2 <= 31) return 'RFC 1918 Private (172.16.0.0/12)'
  if (o1 === 192 && o2 === 168) return 'RFC 1918 Private (192.168.0.0/16)'
  if (o1 === 127) return 'Loopback (127.0.0.0/8)'
  if (o1 === 169 && o2 === 254) return 'Link-Local APIPA (169.254.0.0/16)'
  if (o1 >= 224 && o1 <= 239) return 'Multicast (224.0.0.0/4)'
  return 'Public Routable IPv4'
}

export function calculateCidr(raw: string): CidrResult | { error: string } {
  const trimmed = raw.trim()
  const match = trimmed.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/)
  if (!match) {
    return { error: 'Use valid IPv4 CIDR notation, e.g. 10.10.20.0/24' }
  }

  const octets = [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4])]
  const prefix = Number(match[5])

  if (octets.some((o) => o < 0 || o > 255) || prefix < 0 || prefix > 32) {
    return { error: 'Octets must be 0–255 and prefix length must be /0–/32.' }
  }

  const ipInt =
    (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0)
  const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0)
  const wildcardInt = (~maskInt) >>> 0
  const networkInt = (ipInt & maskInt) >>> 0
  const broadcastInt = (networkInt | wildcardInt) >>> 0
  const totalAddresses = Math.pow(2, 32 - prefix)

  let usableHosts = Math.max(0, totalAddresses - 2)
  let firstHostInt = networkInt + 1
  let lastHostInt = broadcastInt - 1

  if (prefix === 32) {
    usableHosts = 1
    firstHostInt = networkInt
    lastHostInt = networkInt
  } else if (prefix === 31) {
    // RFC 3021 point-to-point link
    usableHosts = 2
    firstHostInt = networkInt
    lastHostInt = broadcastInt
  }

  const network = intToIp(networkInt)
  const wildcardMask = intToIp(wildcardInt)

  return {
    input: trimmed,
    ip: intToIp(ipInt),
    prefix,
    network,
    broadcast: intToIp(broadcastInt),
    subnetMask: intToIp(maskInt),
    wildcardMask,
    firstHost: intToIp(firstHostInt >>> 0),
    lastHost: intToIp(lastHostInt >>> 0),
    totalAddresses,
    usableHosts,
    scope: classifyScope(networkInt),
    binaryIp: toBinaryOctets(networkInt),
    ciscoAcl: `access-list 110 permit ip ${network} ${wildcardMask} any`,
  }
}

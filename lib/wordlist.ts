export const WORDS: Record<string, string[]> = {
  cute:     ['k1tt3n','bunn1e','candy','sugar','peach','mochi','petal','dewdrop','velvet','honey','plum','marshmallow','sprinklz','cookie','pudding','cream','blush','flutter','pinky','starlet','boba','jellybean','cupcake','lychee','sakura'],
  techy:    ['p1xel','byt3','kernel','stack','c0de','ptr','fork','loop','node','void','cache','parse','flux','sync','patch','c0mpile','runtime','deploy','daemon','lambda','qu3ry','hex','mutex','buffer'],
  error:    ['corrupted','gl1tch','broken','404','null','undefined','overflow','segfault','crashed','err0r','corrupt','static','noisy','fuzzy','dropout','l0st','missingno','deadlock','panic'],
  soft:     ['pastel','c10ud','mist','dusk','aurora','silkc0re','softbyt3','haze','veil','gauze','drift','gentle','whisper','velour','gossamer','ether','shimmer','bloom'],
  chaos:    ['chaos','mayhem','haywire','feral','unhinged','wrecked','overl0ad','surge','gl1tch','static','spike','discharge','frenzy','volatile','reckless','unbound'],
  terminal: ['sudo','rm_rf','bash','stdout','stderr','chmod','kill9','devnull','sh3ll','c0nsole','ex1t','pipe','grep','fork','awk','cron','diff','echo'],
}

export const STYLES = Object.keys(WORDS)

const CONNECTORS = ['_', '_', '_', '.', '']
const SUFFIXES   = ['','_','__','x','z','0','1','2','3','s']

const LEET_MAP: Record<string, string[]> = {
  a: ['4','@'], e: ['3'], i: ['1','!'], o: ['0'],
  s: ['5','$'], t: ['7'], g: ['9'], b: ['6'], l: ['1'],
}

export function leetify(word: string, intensity: number): string {
  return word.split('').map(ch => {
    const lower = ch.toLowerCase()
    if (LEET_MAP[lower] && Math.random() * 100 < intensity) {
      const opts = LEET_MAP[lower]
      return opts[Math.floor(Math.random() * opts.length)]
    }
    return ch
  }).join('')
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export interface GenerateOptions {
  styles: string[]
  seed?: string
  leetIntensity: number
  maxLen?: number
  allowDots?: boolean
}

export function generateName(opts: GenerateOptions): string {
  const { styles, seed, leetIntensity, maxLen = 32, allowDots = true } = opts
  const connPool = allowDots ? CONNECTORS : CONNECTORS.filter(c => c !== '.')

  let wordA: string
  let wordB: string

  if (seed && seed.trim() && Math.random() > 0.4) {
    wordA = leetify(seed.toLowerCase().replace(/\s+/g, ''), leetIntensity)
  } else {
    wordA = leetify(pick(WORDS[pick(styles)]), leetIntensity)
  }

  wordB = leetify(pick(WORDS[pick(styles)]), leetIntensity)
  if (wordA === wordB) wordB = leetify(pick(WORDS[pick(styles)]), leetIntensity)

  const connector = pick(connPool)
  const suffix    = Math.random() > 0.65 ? pick(SUFFIXES) : ''
  let name        = wordA + connector + wordB + suffix

  if (name.length > maxLen) name = name.slice(0, maxLen)
  return name
}

export function generateBatch(count: number, opts: GenerateOptions): string[] {
  const seen  = new Set<string>()
  const names: string[] = []
  let attempts = 0
  while (names.length < count && attempts < count * 10) {
    const n = generateName(opts)
    if (!seen.has(n)) { seen.add(n); names.push(n) }
    attempts++
  }
  return names
}

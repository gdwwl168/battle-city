import React from 'react'
import Image from '../hocs/Image'

// 该文件内每个字符逻辑尺寸 8 * 8；数字改为像素块字体，放大后不发糊

type Chars = { [char: string]: (props: { fill: string }) => JSX.Element }

/** 8x8 点阵：'1' 为实心像素，其它为空 */
function PixelChar({ fill, rows, name }: { fill: string; rows: string[]; name: string }) {
  const rects: JSX.Element[] = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '1') {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />)
      }
    }
  })
  return (
    <g className={name} shapeRendering="crispEdges">
      {rects}
    </g>
  )
}

const DIGIT_ROWS: { [d: string]: string[] } = {
  '0': ['0111110', '1100011', '1100011', '1100011', '1100011', '1100011', '0111110', '0000000'],
  '1': ['0011000', '0111000', '0011000', '0011000', '0011000', '0011000', '0111100', '0000000'],
  '2': ['0111110', '1100011', '0000011', '0001110', '0011000', '0110000', '1111111', '0000000'],
  '3': ['0111110', '1100011', '0000011', '0011110', '0000011', '1100011', '0111110', '0000000'],
  '4': ['0001110', '0011110', '0110110', '1100110', '1111111', '0000110', '0000110', '0000000'],
  '5': ['1111111', '1100000', '1111110', '0000011', '0000011', '1100011', '0111110', '0000000'],
  '6': ['0011110', '0110000', '1100000', '1111110', '1100011', '1100011', '0111110', '0000000'],
  '7': ['1111111', '0000011', '0000110', '0001100', '0011000', '0011000', '0011000', '0000000'],
  '8': ['0111110', '1100011', '1100011', '0111110', '1100011', '1100011', '0111110', '0000000'],
  '9': ['0111110', '1100011', '1100011', '0111111', '0000011', '0000110', '0111100', '0000000'],
}

const chars: Chars = {
  ' ': () => <g className="character-blank" />,
  0: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['0']} name="character-0" />,
  1: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['1']} name="character-1" />,
  2: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['2']} name="character-2" />,
  3: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['3']} name="character-3" />,
  4: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['4']} name="character-4" />,
  5: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['5']} name="character-5" />,
  6: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['6']} name="character-6" />,
  7: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['7']} name="character-7" />,
  8: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['8']} name="character-8" />,
  9: ({ fill }) => <PixelChar fill={fill} rows={DIGIT_ROWS['9']} name="character-9" />,
  a: ({ fill }) => (
    <g className="character-a" fill={fill}>
      <path d="M3,0 h3 v1 h1 v1 h1 v5 h-2 v-5 h-1 v-1 h-1 v1 h-1 v5 h-2 v-5 h1 v-1 h1 v-1" />
      <rect x={3} y={4} width={3} height={1} />
    </g>
  ),
  b: ({ fill }) => (
    <g className="character-b" fill={fill}>
      <rect x={1} y={0} width={2} height={7} />
      <rect x={3} y={0} width={4} height={1} />
      <rect x={3} y={3} width={4} height={1} />
      <rect x={3} y={6} width={4} height={1} />
      <rect x={6} y={1} width={2} height={2} />
      <rect x={6} y={4} width={2} height={2} />
    </g>
  ),
  c: ({ fill }) => (
    <path
      className="character-c"
      fill={fill}
      d="M3,0 h4 v1 h1 v1 h-2 v-1 h-2 v1 h-1 v3 h1 v1 h2 v-1 h2 v1 h-1 v1 h-4 v-1 h-1 v-1 h-1 v-3 h1 v-1 h1 v-1"
    />
  ),
  d: ({ fill }) => (
    <g className="character-d" fill={fill}>
      <rect x={1} y={0} width={2} height={7} />
      <rect x={3} y={0} width={3} height={1} />
      <rect x={5} y={1} width={2} height={1} />
      <rect x={6} y={2} width={2} height={3} />
      <rect x={5} y={5} width={2} height={1} />
      <rect x={3} y={6} width={3} height={1} />
    </g>
  ),
  e: ({ fill }) => (
    <g className="character-e" fill={fill}>
      <rect x={2} y={0} width={2} height={7} />
      <rect x={4} y={0} width={4} height={1} />
      <rect x={4} y={3} width={3} height={1} />
      <rect x={4} y={6} width={4} height={1} />
    </g>
  ),
  f: ({ fill }) => (
    <g className="character-f" fill={fill}>
      <rect x={1} y={0} width={2} height={7} />
      <rect x={3} y={0} width={5} height={1} />
      <rect x={3} y={3} width={4} height={1} />
    </g>
  ),
  g: ({ fill }) => (
    <path
      className="character-g"
      fill={fill}
      d="M3,0 h5 v1 h-4 v1 h-1 v3 h1 v1 h2 v-2 h-1 v-1 h3 v4 h-5 v-1 h-1 v-1 h-1 v-3 h1 v-1 h1 v-1"
    />
  ),
  h: ({ fill }) => (
    <g className="character-h" fill={fill}>
      <rect x={1} y={0} width={2} height={7} />
      <rect x={3} y={3} width={3} height={1} />
      <rect x={6} y={0} width={2} height={7} />
    </g>
  ),
  i: ({ fill }) => (
    <g className="character-i" fill={fill}>
      <rect x={2} y={0} width={6} height={1} />
      <rect x={4} y={1} width={2} height={5} />
      <rect x={2} y={6} width={6} height={1} />
    </g>
  ),
  j: ({ fill }) => (
    <g className="character-j" fill={fill}>
      <rect x={6} y={0} width={2} height={6} />
      <rect x={1} y={5} width={2} height={1} />
      <rect x={2} y={6} width={5} height={1} />
    </g>
  ),
  k: ({ fill }) => (
    <path
      className="character-k"
      fill={fill}
      d="M1,0 h2 v3 h1 v-1 h1 v-1 h1 v-1 h2 v1 h-1 v1 h-1 v1 h-1 v1 h1 v1 h1 v1 h1 v1 h-3 v-1 h-1 v-1 h-1 v2 h-2 v-7"
    />
  ),
  l: ({ fill }) => (
    <g className="character-l" fill={fill}>
      <rect x={2} y={0} width={2} height={6} />
      <rect x={2} y={6} width={6} height={1} />
    </g>
  ),
  m: ({ fill }) => (
    <path
      className="character-m"
      fill={fill}
      d="M1,0 h2 v1 h1 v1 h1 v-1 h1 v-1 h2 v7 h-2 v-3 h-1 v1 h-1 v-1 h-1 v3 h-2 v-7"
    />
  ),
  n: ({ fill }) => (
    <g className="character-n" fill={fill}>
      <rect x={1} y={0} width={2} height={7} />
      <rect x={6} y={0} width={2} height={7} />
      <rect x={3} y={1} width={1} height={2} />
      <rect x={4} y={2} width={1} height={2} />
      <rect x={5} y={3} width={1} height={2} />
    </g>
  ),
  o: ({ fill }) => (
    <g className="character-o" fill={fill}>
      <rect x={2} y={0} width={5} height={1} />
      <rect x={2} y={6} width={5} height={1} />
      <rect x={1} y={1} width={2} height={5} />
      <rect x={6} y={1} width={2} height={5} />
    </g>
  ),
  p: ({ fill }) => (
    <g className="character-p" fill={fill}>
      <rect x={1} y={0} width={2} height={7} />
      <rect x={3} y={0} width={4} height={1} />
      <rect x={3} y={4} width={4} height={1} />
      <rect x={6} y={1} width={2} height={3} />
    </g>
  ),
  q: ({ fill }) => (
    <path
      className="character-q"
      fill={fill}
      d="M2,0 h5 v1 h1 v4 h-1 v1 h1 v1 h-1 v-1 h-2 v-1 h-1 v-1 h2 v-3 h-3 v5 h3 v1 h-4 v-1 h-1 v-5 h1 v-1"
    />
  ),
  r: ({ fill }) => (
    <path
      className="character-r"
      fill={fill}
      d="M1,0 h6 v1 h1 v3 h-3 v-1 h1 v-2 h-3 v3 h3 v1 h1 v1 h1 v1 h-3 v-1 h-1 v-1 h-1 v2 h-2 v-7"
    />
  ),
  s: ({ fill }) => (
    <path
      className="character-s"
      fill={fill}
      d="M2,0 h4 v1 h1 v1 h-2 v-1 h-2 v2 h4 v1 h1 v2 h-1 v1 h-5 v-1 h-1 v-1 h2 v1 h3 v-2 h-4 v-1 h-1 v-2 h1 v-1"
    />
  ),
  t: ({ fill }) => (
    <g className="character-t" fill={fill}>
      <rect x={2} y={0} width={6} height={1} />
      <rect x={4} y={1} width={2} height={6} />
    </g>
  ),
  u: ({ fill }) => (
    <g className="character-u" fill={fill}>
      <rect x={1} y={0} width={2} height={6} />
      <rect x={6} y={0} width={2} height={6} />
      <rect x={2} y={6} width={5} height={1} />
    </g>
  ),
  v: ({ fill }) => (
    <path
      className="character-v"
      fill={fill}
      d="M1,0 h2 v3 h1 v1 h1 v-1 h1 v-3 h2 v4 h-1 v1 h-1 v1 h-1 v1 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-4"
    />
  ),
  w: ({ fill }) => (
    <path
      className="character-w"
      fill={fill}
      d="M1,0 h2 v3 h1 v-1 h1 v1 h1 v-3 h2 v7 h-2 v-1 h-1 v-1 h-1 v1 h-1 v1 h-2 v-7"
    />
  ),
  x: ({ fill }) => (
    <path
      className="character-x"
      fill={fill}
      d="M1,0 h2 v1 h1 v1 h1 v-1 h1 v-1 h2 v2 h-1 v1 h-1 v1 h1 v1 h1 v2 h-2 v-1 h-1 v-1 h-1 v1 h-1 v1 h-2 v-2 h1 v-1 h1 v-1 h-1 v-1 h-1 v-2"
    />
  ),
  y: ({ fill }) => (
    <path
      className="character-y"
      fill={fill}
      d="M2,0 h2 v3 h2 v-3 h2 v3 h-1 v1 h-1 v3 h-2 v-3 h-1 v-1 h-1 v-3"
    />
  ),
  z: ({ fill }) => (
    <path
      className="character-z"
      fill={fill}
      d="M1,0 h7 v2 h-1 v1 h-1 v1 h-1 v1 h-1 v1 h4 v1 h-7 v-2 h1 v-1 h1 v-1 h1 v-1 h1 v-1 h-4 v-1"
    />
  ),
  '-': ({ fill }) => (
    <rect className="character-dash" fill={fill} x="1" y="3" width="6" height="2" />
  ),
  '+': ({ fill }) => (
    <g className="character-plus" fill={fill}>
      <rect x="1" y="3" width="6" height="2" />
      <rect x="3" y="1" width="2" height="6" />
    </g>
  ),
  ':': ({ fill }) => (
    <g className="character-colon" fill={fill}>
      <rect x="2" y="1" width="2" height="2" />
      <rect x="2" y="5" width="2" height="2" />
    </g>
  ),
  '.': ({ fill }) => (
    <rect className="character-dot" x="2" y="5" width="2" height="2" fill={fill} />
  ),
  '?': ({ fill }) => (
    <g className="character-question-mark" fill={fill}>
      <path d="M2,0 h5 v1 h1 v2 h-1 v1 h-1 v1 h-3 v-1 h2 v-1 h1 v-2 h-3 v2 h-2 v-2 h1 v-1" />
      <rect x="3" y="6" width="3" height="1" />
    </g>
  ),
  ['\u2160'.toLowerCase()]: ({ fill }) => (
    <path
      className="character-roman-numeral-one"
      fill={fill}
      d="M2,0 h4 v1 h-1 v5 h1 v1 h-4 v-1 h1 v-5 h-1 v-1"
    />
  ),
  ['\u2161'.toLowerCase()]: ({ fill }) => (
    <g className="character-roman-numeral-two" fill={fill}>
      <rect x={2} y={0} width={5} height={1} />
      <rect x={3} y={1} width={1} height={5} />
      <rect x={5} y={1} width={1} height={5} />
      <rect x={2} y={6} width={5} height={1} />
    </g>
  ),
  ['\u2190'.toLowerCase()]: ({ fill }) => (
    <path
      className="character-leftwards-arrow"
      fill={fill}
      d="M1,3 h1 v-1 h1 v-1 h1 v-1 h1 v2 h3 v3 h-3 v2 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1"
    />
  ),
  ['\u2191'.toLowerCase()]: ({ fill }) => (
    <path
      className="character-upwards-arrow"
      transform="translate(8,-1) rotate(90)"
      fill={fill}
      d="M1,3 h1 v-1 h1 v-1 h1 v-1 h1 v2 h3 v3 h-3 v2 h-1 v-1 h-1 v-1 h-1 v-1 h-1 v-1"
    />
  ),
  ['\u2192'.toLowerCase()]: ({ fill }) => (
    <path
      className="character-rightwards-arrow"
      fill={fill}
      d="M1,2 h3 v-2 h1 v1 h1 v1 h1 v1 h1 v1 h-1 v1 h-1 v1 h-1 v1 h-1 v-2 h-3 v-3"
    />
  ),
  ['\u2193'.toLowerCase()]: ({ fill }) => (
    <path
      className="character-downwards-arrow"
      transform="translate(8,-1) rotate(90)"
      fill={fill}
      d="M1,2 h3 v-2 h1 v1 h1 v1 h1 v1 h1 v1 h-1 v1 h-1 v1 h-1 v1 h-1 v-2 h-3 v-3"
    />
  ),
  ['\u00a9'.toLocaleLowerCase()]: ({ fill }) => (
    <g className="character-copyright-sign" fill={fill}>
      <rect x={2} y={0} width={4} height={1} />
      <rect x={2} y={7} width={4} height={1} />
      <rect x={0} y={2} width={1} height={4} />
      <rect x={7} y={2} width={1} height={4} />
      <rect x={1} y={1} width={1} height={1} />
      <rect x={6} y={1} width={1} height={1} />
      <rect x={1} y={6} width={1} height={1} />
      <rect x={6} y={6} width={1} height={1} />
      <path d="M3,2 h3 v1 h-3 v2 h3 v1 h-3 v-1 h-1 v-2 h1 v-1" />
    </g>
  ),
}

type Props = {
  content: string
  x?: number
  y?: number
  fill?: string
  style?: React.CSSProperties
}

export default class Text extends React.PureComponent<Props> {
  static support(char: string) {
    return char in chars
  }

  render() {
    const { content, x = 0, y = 0, fill = 'white', style = {} } = this.props
    const raw = content.toLowerCase()
    // 数字单独放大（混排如 "HI- 20000" 里的分数也会变清晰）；字母保持原尺寸
    const DIGIT_SCALE = 2
    let cursor = 0
    const nodes: JSX.Element[] = []
    Array.from(raw).forEach((char, i) => {
      const Component = chars[char]
      DEV.ASSERT && console.assert(Component != null, `Character '${char}' Not Implemented.`)
      const isDigit = char >= '0' && char <= '9'
      const scale = isDigit ? DIGIT_SCALE : 1
      const at = cursor
      cursor += 8 * scale
      nodes.push(
        <g
          key={i}
          transform={
            scale === 1 ? `translate(${at},0)` : `translate(${at},0) scale(${scale})`
          }
          shapeRendering="crispEdges"
        >
          {Component ? <Component fill={fill} /> : null}
        </g>,
      )
    })
    return (
      <g
        className="text"
        transform={`translate(${x},${y})`}
        style={{ shapeRendering: 'crispEdges', ...style }}
        shapeRendering="crispEdges"
      >
        {nodes}
      </g>
    )
  }
}

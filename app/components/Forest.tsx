import React from 'react'
import Image from '../hocs/Image'
import { Bitmap } from './elements'

/** 丛林色；整体透明度由 Forest 的 style.opacity / CSS .forest-layer 控制 */
const scheme = {
  a: '#8CD600',
  b: '#005208',
  c: '#084A00',
  d: 'none',
}

// 更清晰的叶丛点阵（减少脏乱暗块）
const d = [
  'dbbacbad',
  'baacabaa',
  'bbacbaaa',
  'cabaabca',
  'baacaaab',
  'bcbaaaaa',
  'aabaacaa',
  'daacaaad',
]

export default class Forest extends React.PureComponent<Point> {
  render() {
    const { x, y } = this.props
    return (
      <Image
        imageKey="Forest"
        transform={`translate(${x},${y})`}
        width="16"
        height="16"
        style={{ opacity: 1 }}
      >
        <Bitmap x={0} y={0} d={d} scheme={scheme} />
        <Bitmap x={8} y={0} d={d} scheme={scheme} />
        <Bitmap x={0} y={8} d={d} scheme={scheme} />
        <Bitmap x={8} y={8} d={d} scheme={scheme} />
      </Image>
    )
  }
}

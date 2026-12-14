import React, { useState } from 'react'
import { useData } from '../data/DataContext'

interface Props {
  index: number
  onMove: (from: number, to: number) => void
  children: React.ReactNode
  className?: string
}

/** 编辑模式下可拖动排序的列表项包装 */
export function Sortable({ index, onMove, children, className = '' }: Props) {
  const { editMode } = useData()
  const [over, setOver] = useState(false)

  if (!editMode) return <div className={className}>{children}</div>

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', String(index))
        e.dataTransfer.effectAllowed = 'move'
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setOver(false)
        const from = Number(e.dataTransfer.getData('text/plain'))
        if (!Number.isNaN(from) && from !== index) onMove(from, index)
      }}
      className={`${className} flex items-start gap-2 rounded-sm transition-shadow ${
        over ? 'ring-2 ring-gold ring-offset-2 ring-offset-paper' : ''
      }`}
    >
      <span
        className="cursor-grab active:cursor-grabbing select-none text-gold/70 pt-1 shrink-0"
        title="按住拖动调整顺序"
        aria-hidden
      >
        ⠿
      </span>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  )
}

/** 数组元素移动的纯函数 */
export function moveItem<T>(arr: T[], from: number, to: number): T[] {
  const next = arr.slice()
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

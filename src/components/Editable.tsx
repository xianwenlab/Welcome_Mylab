import React, { useEffect, useRef } from 'react'
import { useData } from '../data/DataContext'

type Tag = 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'li' | 'a' | 'strong'

interface Props {
  value: string
  onCommit: (v: string) => void
  className?: string
  tag?: Tag
  placeholder?: string
}

/** 非编辑态为普通文本；编辑态就地可改（失焦提交） */
export function Editable({ value, onCommit, className = '', tag = 'span', placeholder = '（点击填写）' }: Props) {
  const { editMode } = useData()
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (el && document.activeElement !== el) el.textContent = value
  }, [value, editMode])

  if (!editMode) {
    return React.createElement(tag, { className }, value || placeholder)
  }
  return React.createElement(tag, {
    ref,
    contentEditable: true,
    suppressContentEditableWarning: true,
    spellCheck: false,
    title: '点击修改文字',
    className: `${className} outline-none cursor-text border-b border-dashed border-gold/60 focus:border-solid focus:border-gold focus:bg-gold/10 rounded-sm transition-colors`,
    onBlur: (e: React.FocusEvent<HTMLElement>) => {
      const text = (e.currentTarget.textContent ?? '').trim()
      if (text !== value) onCommit(text)
    },
  })
}

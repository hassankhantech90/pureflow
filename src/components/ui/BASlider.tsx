'use client'

import { useRef, useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
  label: string
  className?: string
}

export function BASlider({ beforeSrc, afterSrc, beforeAlt, afterAlt, label, className }: Props) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPosition((x / rect.width) * 100)
  }, [])

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging.current) return
    updatePosition(e.clientX)
  }, [updatePosition])

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX)
  }, [updatePosition])

  return (
    <div className={cn('relative overflow-hidden rounded-[8px] select-none', className)}>
      <p className="text-xs font-semibold text-[#0B2942] mb-2 text-center">{label}</p>
      <div
        ref={containerRef}
        className="relative cursor-col-resize rounded-[8px] overflow-hidden"
        style={{ aspectRatio: '4/3' }}
        onMouseDown={() => { isDragging.current = true }}
        onMouseUp={() => { isDragging.current = false }}
        onMouseLeave={() => { isDragging.current = false }}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
        aria-label={`Before and after comparison: ${label}`}
        role="img"
      >
        {/* AFTER (bottom layer — full width) */}
        <div className="absolute inset-0 bg-slate-200">
          <img
            src={afterSrc}
            alt={afterAlt}
            className="w-full h-full object-cover"
            draggable={false}
            onError={(e) => {
              const el = e.currentTarget
              el.style.display = 'none'
              if (el.parentElement) {
                el.parentElement.style.background = '#168BD2'
              }
            }}
          />
          <span className="absolute bottom-2 right-3 text-xs font-bold text-white bg-[#168BD2] px-2 py-0.5 rounded">
            AFTER
          </span>
        </div>

        {/* BEFORE (top layer — clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <div className="absolute inset-0 bg-slate-300" style={{ width: `${10000 / position}%` }}>
            <img
              src={beforeSrc}
              alt={beforeAlt}
              className="w-full h-full object-cover"
              draggable={false}
              onError={(e) => {
                const el = e.currentTarget
                el.style.display = 'none'
                if (el.parentElement) {
                  el.parentElement.style.background = '#94a3b8'
                }
              }}
            />
          </div>
          <span className="absolute bottom-2 left-3 text-xs font-bold text-white bg-slate-600 px-2 py-0.5 rounded">
            BEFORE
          </span>
        </div>

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-10"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-[#168BD2]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

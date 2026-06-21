'use client'

import { useState, useRef, useCallback } from 'react'
import { MoveHorizontal } from 'lucide-react'

interface BeforeAfterSliderProps {
  label?: string
  location?: string
}

export default function BeforeAfterSlider({ label = 'Residential Duct', location = 'Toronto, ON' }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPosition((x / rect.width) * 100)
  }, [])

  const handleMouseDown = () => { isDragging.current = true }
  const handleMouseMove = (e: React.MouseEvent) => { if (isDragging.current) updatePosition(e.clientX) }
  const handleMouseUp = () => { isDragging.current = false }
  const handleTouchMove = (e: React.TouchEvent) => { updatePosition(e.touches[0].clientX) }

  return (
    <div className="rounded-lg overflow-hidden shadow-card border border-slate-100">
      <div
        ref={containerRef}
        className="relative h-56 select-none cursor-col-resize"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        aria-label={`Before and after slider for ${label}`}
        role="slider"
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* Before panel */}
        <div className="absolute inset-0 bg-slate-300 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-slate-400 mx-auto mb-2 flex items-center justify-center">
              <span className="text-slate-600 text-xs font-medium">IMG</span>
            </div>
            <span className="text-slate-500 text-xs font-medium uppercase tracking-wide">Before</span>
          </div>
        </div>

        {/* After panel — clipped */}
        <div
          className="absolute inset-0 bg-[#27C5C3]/20 flex items-center justify-center overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#27C5C3]/40 mx-auto mb-2 flex items-center justify-center">
              <span className="text-[#0B2942] text-xs font-medium">IMG</span>
            </div>
            <span className="text-[#0B2942] text-xs font-medium uppercase tracking-wide">After</span>
          </div>
        </div>

        {/* Divider handle */}
        <div
          className="absolute top-0 bottom-0 flex items-center justify-center z-10"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="w-0.5 h-full bg-white/80" />
          <div className="absolute w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4 text-[#168BD2]" />
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-2 left-3 bg-black/40 text-white text-xs px-2 py-0.5 rounded">Before</div>
        <div className="absolute bottom-2 right-3 bg-[#168BD2] text-white text-xs px-2 py-0.5 rounded">After</div>
      </div>
      <div className="bg-white px-4 py-3">
        <p className="text-[#0B2942] text-sm font-medium">{label}</p>
        <p className="text-slate-400 text-xs">{location}</p>
      </div>
    </div>
  )
}

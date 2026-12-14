import type React from 'react'
/** 猫狗玩耍溜球：小球来回滚动，猫狗蹦跳摇尾，循环动画 */
export default function PlayfulPets({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 -62 360 222" style={style} className={`pointer-events-none select-none h-auto ${className}`} aria-hidden>
      {/* 草地小草 */}
      {[
        'M30,150 q3,-12 6,0 M36,150 q3,-9 6,0',
        'M330,150 q3,-12 6,0 M324,150 q3,-9 6,0',
        'M180,152 q3,-10 6,0',
      ].map((d, i) => (
        <path key={i} d={d} stroke="#9CC3A4" strokeWidth="2" fill="none" strokeLinecap="round" />
      ))}

      {/* ===== 猫（左侧，伸爪拍球） ===== */}
      <g className="pp-cat">
        {/* 尾巴（摇动） */}
        <path className="pp-tail" d="M-24,-10 C-38,-14 -40,-30 -30,-34" stroke="#E8B070" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* 身体 */}
        <ellipse cx="0" cy="-14" rx="26" ry="17" fill="#EFC08F" />
        <path d="M-14,-26 q6,8 0,16 M-4,-29 q6,9 0,18" stroke="#D89A55" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* 头 */}
        <circle cx="24" cy="-30" r="15" fill="#EFC08F" />
        <path d="M14,-42 l-2,-9 8,4 Z M34,-42 l2,-9 -8,4 Z" fill="#EFC08F" />
        <path d="M14,-42 l-1,-6 5,3 Z M34,-42 l1,-6 -5,3 Z" fill="#D89A55" />
        {/* 眯眼 + 胡须 */}
        <path d="M18,-31 q3,2.5 6,0 M30,-31 q3,2.5 6,0" stroke="#7A5A34" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M10,-28 l-9,-1 M10,-25 l-9,2 M40,-28 l8,-1 M40,-25 l8,2" stroke="#B98F5C" strokeWidth="1" />
        <path d="M24,-25 q2,2 4,0" stroke="#C96A5A" strokeWidth="1.6" fill="none" />
        {/* 前爪（拍球） */}
        <path className="pp-paw" d="M20,-8 C26,-16 34,-18 42,-14" stroke="#EFC08F" strokeWidth="7" fill="none" strokeLinecap="round" />
      </g>

      {/* ===== 狗（右侧，鞠躬邀玩） ===== */}
      <g className="pp-dog">
        {/* 尾巴（摇动） */}
        <path className="pp-tail2" d="M26,-12 C40,-16 44,-30 34,-36" stroke="#C9C0B4" strokeWidth="7" fill="none" strokeLinecap="round" />
        {/* 身体 */}
        <ellipse cx="2" cy="-16" rx="28" ry="18" fill="#E7E2D8" />
        <ellipse cx="10" cy="-12" rx="10" ry="7" fill="#C9B99F" opacity="0.6" />
        {/* 头（下压 playful bow） */}
        <circle cx="-24" cy="-18" r="16" fill="#E7E2D8" />
        <ellipse cx="-34" cy="-22" rx="6" ry="11" fill="#B7AD9E" transform="rotate(18 -34 -22)" />
        <ellipse cx="-13" cy="-22" rx="6" ry="11" fill="#B7AD9E" transform="rotate(-14 -13 -22)" />
        <circle cx="-30" cy="-16" r="2.4" fill="#4A4440" />
        <circle cx="-18" cy="-16" r="2.4" fill="#4A4440" />
        <circle cx="-30.8" cy="-16.8" r="0.8" fill="#fff" />
        <circle cx="-18.8" cy="-16.8" r="0.8" fill="#fff" />
        <ellipse cx="-24" cy="-9" rx="3.2" ry="2.4" fill="#4A4440" />
        <path className="pp-tongue" d="M-24,-7 q0,6 3,8" stroke="#E8918A" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        {/* 前爪 */}
        <path d="M-30,-2 l0,4 M-18,-2 l0,4" stroke="#E7E2D8" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* ===== 溜球（来回滚动） ===== */}
      <g transform="translate(180,150)">
      <g className="pp-ball">
        <circle cx="0" cy="-11" r="11" fill="#D97B6C" />
        <path d="M-9,-18 A11,11 0 0,1 9,-18 M-11,-11 A11,11 0 0,1 11,-11 M-9,-4 A11,11 0 0,0 9,-4" stroke="#F6EFE2" strokeWidth="2.6" fill="none" />
        <circle cx="-3.5" cy="-14" r="2" fill="#fff" opacity="0.7" />
      </g>
      </g>
    </svg>
  )
}

import React from 'react';

function Pine({ x, y, scale = 1, color = '#102e32' }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M0 0 -13 25 -7 23 -19 43 -11 40 -24 59 24 59 11 40 19 43 7 23 13 25Z" fill={color}/>
    <path d="m0 3 -10 20 10-5 10 5zm0 19 -15 19 15-7 15 7zm0 18 -20 17 20-6 20 6z" fill="#91afab" opacity=".46"/>
  </g>;
}
export function NorthPoleScene() {
  const trees = Array.from({ length: 27 }, (_, i) => ({ x: i * 47 - 15, y: 233 + Math.sin(i * 2.4) * 14, scale: .55 + (i % 4) * .18 }));
  return <svg className="north-scene" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#10233c"/><stop offset=".65" stopColor="#29445b"/><stop offset="1" stopColor="#577480"/></linearGradient>
      <radialGradient id="halo"><stop stopColor="#f8dca0" stopOpacity=".4"/><stop offset="1" stopColor="#f8dca0" stopOpacity="0"/></radialGradient>
      <linearGradient id="snowhill" x2="0" y2="1"><stop stopColor="#a6c1c6"/><stop offset="1" stopColor="#557882"/></linearGradient>
      <pattern id="stars" width="133" height="89" patternUnits="userSpaceOnUse"><circle cx="17" cy="15" r="1" fill="#e7d4ab" opacity=".7"/><circle cx="87" cy="45" r="1.4" fill="#f6e4be" opacity=".75"/><circle cx="119" cy="8" r=".8" fill="#fff" opacity=".7"/><circle cx="43" cy="72" r=".8" fill="#fff" opacity=".6"/></pattern>
    </defs>
    <path fill="url(#sky)" d="M0 0h1200v300H0z"/>
    <path fill="url(#stars)" d="M0 0h1200v250H0z"/>
    <circle cx="1000" cy="72" r="105" fill="url(#halo)"/>
    <circle cx="1000" cy="72" r="31" fill="#f2d69c"/>
    <circle cx="990" cy="64" r="5" fill="#d9b77d" opacity=".38"/><circle cx="1009" cy="82" r="8" fill="#d9b77d" opacity=".25"/>
    <path d="M0 207 89 139 145 175 221 106 305 180 376 140 473 210 590 153 670 195 766 126 830 165 917 108 1010 172 1102 120 1200 184V300H0Z" fill="#45647a"/>
    <path d="m89 139-30 42 29-13 20 10zm132-33-45 51 44-23 34 20zm545 20-42 48 42-20 33 16zm151-18-51 48 49-24 39 22zm185 12-39 42 39-17 38 20z" fill="#a8bac4" opacity=".8"/>
    <path d="M0 237Q113 176 220 217T451 218 680 210 902 204 1200 206V300H0Z" fill="#365963"/>
    <g transform="translate(845 174)">
      <path d="M0 48V20l24-19 25 19v28z" fill="#263b42"/><path d="m-5 22 29-26 30 26-8 1L24 5 2 25z" fill="#b3c6c6"/>
      <path d="M19 48V33h10v15M8 24h8v9H8zm27 0h8v9h-8z" fill="#e7bb70"/>
      <path d="M56 51V29l18-15 20 15v22z" fill="#35464a"/><path d="m51 30 23-22 25 22-7 1-18-15-18 16z" fill="#a9bdbc"/><path d="M65 33h8v9h-8zm14 0h8v9h-8z" fill="#e9c184"/>
      <path d="M103 51V17l16-13 19 13v34z" fill="#344448"/><path d="m99 19 20-20 24 20-8 1-16-14-15 15z" fill="#aec2c1"/><path d="M112 25h8v11h-8zm13 0h7v11h-7z" fill="#e9c184"/>
    </g>
    <path d="M0 253Q155 217 310 249T610 243 834 235 1045 234 1200 226V300H0Z" fill="url(#snowhill)"/>
    {trees.filter(t => t.x < 260 || t.x > 765).map(t => <Pine key={t.x} {...t}/>)}
    <path d="M0 280Q145 247 283 278T567 276 830 267 1041 276 1200 254V300H0Z" fill="#b3c9cc"/>
    <path d="M0 290Q160 266 300 291T600 290 900 283 1200 278V300H0Z" fill="#d0dcd9"/>
  </svg>;
}
export function Lights() {
  return <div className="lights" aria-hidden="true">
    <svg viewBox="0 0 1200 38" preserveAspectRatio="none"><path d="M0 3 Q150 30 300 3 T600 3 T900 3 T1200 3" fill="none" stroke="#7e7964" strokeWidth="1.5"/></svg>
    {Array.from({length: 25}, (_, i) => <i key={i} style={{'--i': i, left: `${i * 4.1}%`, top: `${3 + 12 * Math.abs(Math.sin(i * Math.PI / 6))}px`}} />)}
  </div>;
}

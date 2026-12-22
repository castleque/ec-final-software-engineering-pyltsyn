// Рисунки к профессиям и проектам. Нарисованы кодом (SVG), поэтому всегда чёткие.
// Тексты внутри — только код и цифры, их не нужно переводить
const C = { dark: '#0b1526', panel: '#16263f', blue: '#1b5a9a', sky: '#8fb8e0', soft: '#e1ebf5', white: '#ffffff', green: '#5fc992' }

// Полоски вместо строк текста: [x, y, ширина, цвет]
function Lines({ items, height = 8 }) {
  return items.map(([x, y, width, color]) => (
    <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx={height / 2} fill={color} />
  ))
}

// Окно браузера или программы
function Window({ fill, dots }) {
  return (
    <>
      <rect x="40" y="28" width="240" height="172" rx="14" fill={fill} />
      {[58, 72, 86].map((x) => (
        <circle key={x} cx={x} cy="44" r="4" fill={dots} />
      ))}
    </>
  )
}

function Phone({ children }) {
  return (
    <>
      <rect x="108" y="18" width="104" height="190" rx="20" fill={C.dark} />
      <rect x="114" y="24" width="92" height="190" rx="15" fill={C.white} />
      {children}
    </>
  )
}

const scenes = {
  // Страница сайта: заголовок, кнопка и карточки
  front: { background: C.soft, drawing: (
    <>
      <Window fill={C.white} dots={C.sky} />
      <Lines items={[[58, 66, 96, C.dark], [58, 84, 70, C.sky]]} height={10} />
      <rect x="58" y="104" width="54" height="18" rx="7" fill={C.blue} />
      <rect x="176" y="62" width="86" height="60" rx="10" fill={C.sky} />
      {[58, 128, 198].map((x) => <rect key={x} x={x} y="136" width="64" height="60" rx="9" fill={C.soft} />)}
    </>
  ) },
  // База данных отдаёт данные
  back: { background: C.dark, drawing: (
    <>
      {[136, 98, 60].map((y) => (
        <g key={y}>
          <rect x="44" y={y} width="96" height="30" rx="9" fill={C.blue} />
          <circle cx="60" cy={y + 15} r="4" fill={C.green} />
          <rect x="76" y={y + 11} width="46" height="8" rx="4" fill={C.sky} />
        </g>
      ))}
      <path d="M150 113h26" stroke={C.sky} strokeWidth="4" strokeDasharray="6 6" />
      <rect x="184" y="50" width="100" height="126" rx="12" fill={C.panel} />
      <text x="196" y="76" fill={C.sky} fontFamily="monospace" fontSize="11">
        {'{'}
        <tspan x="204" dy="20">&quot;id&quot;: 7,</tspan>
        <tspan x="204" dy="20">&quot;ok&quot;: true</tspan>
        <tspan x="196" dy="20">{'}'}</tspan>
      </text>
    </>
  ) },
  // Слева страница, справа код
  full: { background: C.blue, drawing: (
    <>
      <Window fill={C.white} dots={C.sky} />
      <path d="M160 28h106a14 14 0 0 1 14 14v158H160z" fill={C.dark} />
      <Lines items={[[58, 66, 76, C.dark], [58, 82, 52, C.sky]]} />
      <rect x="58" y="102" width="84" height="62" rx="9" fill={C.soft} />
      <Lines items={[[176, 66, 40, C.sky], [188, 84, 72, C.blue], [188, 102, 54, C.green], [188, 120, 66, C.blue], [176, 138, 30, C.sky]]} />
    </>
  ) },
  // Конвейер запуска: шаги отмечены галочками
  devops: { background: C.panel, drawing: (
    <>
      <path d="M70 90h180" stroke={C.blue} strokeWidth="6" />
      {[70, 160, 250].map((x) => (
        <g key={x}>
          <circle cx={x} cy="90" r="25" fill={x === 250 ? C.green : C.blue} />
          <path d={`M${x - 10} 90l7 8 13-15`} fill="none" stroke={C.white} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <Lines items={[[48, 132, 44, C.sky], [138, 132, 44, C.sky], [228, 132, 44, C.sky]]} />
    </>
  ) },
  // Список проверок, одна нашла ошибку
  qa: { background: C.soft, drawing: (
    <>
      <rect x="54" y="26" width="212" height="180" rx="14" fill={C.white} />
      {[46, 82, 118].map((y, i) => (
        <g key={y}>
          <circle cx="82" cy={y + 9} r="11" fill={i === 1 ? '#d9534f' : C.green} />
          <path d={i === 1 ? `M78 ${y + 5}l8 8m0-8l-8 8` : `M77 ${y + 9}l4 4 7-8`} fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
          <rect x="106" y={y + 5} width={i === 1 ? 90 : 130} height="8" rx="4" fill={i === 1 ? '#e8a9a7' : C.sky} />
        </g>
      ))}
    </>
  ) },
  mobile: { background: C.sky, drawing: (
    <Phone>
      <rect x="124" y="42" width="72" height="54" rx="10" fill={C.blue} />
      <Lines items={[[124, 106, 58, C.dark], [124, 120, 40, C.sky]]} />
      <rect x="124" y="138" width="72" height="20" rx="8" fill={C.blue} />
    </Phone>
  ) },
  // Макет: рамка выделения и палитра
  design: { background: C.dark, drawing: (
    <>
      <rect x="54" y="40" width="140" height="100" rx="14" fill={C.blue} />
      <circle cx="104" cy="90" r="28" fill={C.sky} />
      <rect x="120" y="70" width="48" height="48" rx="10" fill={C.white} />
      <rect x="46" y="32" width="156" height="116" fill="none" stroke={C.sky} strokeWidth="2" />
      {[[46, 32], [202, 32], [46, 148], [202, 148]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill={C.white} />)}
      {[C.blue, C.sky, C.soft, C.green].map((color, i) => <circle key={color} cx="246" cy={46 + i * 30} r="11" fill={color} />)}
    </>
  ) },
  // KidzGo: детские сады на карте
  map: { background: C.soft, drawing: (
    <Phone>
      <path d="M114 78l92-22M114 128l92 14M150 24v190" stroke={C.soft} strokeWidth="9" />
      {[[138, 60], [182, 96], [146, 142]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`} fill={i === 1 ? C.blue : C.sky}>
          <path d="M0 16C-9 5-12 0-12-5a12 12 0 0 1 24 0C12 0 9 5 0 16z" />
          <circle cy="-5" r="4.5" fill={C.white} />
        </g>
      ))}
    </Phone>
  ) },
  // JumushTap: список подработок
  jobs: { background: C.blue, drawing: (
    <Phone>
      {[40, 84, 128].map((y, i) => (
        <g key={y}>
          <rect x="122" y={y} width="76" height="36" rx="9" fill={C.soft} />
          <circle cx="136" cy={y + 18} r="8" fill={i ? C.sky : C.blue} />
          <Lines items={[[150, y + 10, 40, C.dark], [150, y + 21, 26, C.sky]]} height={6} />
        </g>
      ))}
    </Phone>
  ) },
  // SafeNet: сеть школы под защитой
  net: { background: C.dark, drawing: (
    <>
      <path d="M160 90L70 48M160 90l90-42M160 90l-90 48M160 90l90 48" stroke={C.blue} strokeWidth="4" />
      {[[70, 48], [250, 48], [70, 138], [250, 138]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x - 22} y={y - 15} width="44" height="30" rx="7" fill={C.panel} stroke={C.sky} strokeWidth="2" />
          <circle cx={x} cy={y} r="4" fill={C.green} />
        </g>
      ))}
      <path d="M160 46l36 13v28c0 24-15 38-36 48-21-10-36-24-36-48V59z" fill={C.blue} stroke={C.sky} strokeWidth="3" />
      <path d="M144 90l12 13 21-25" fill="none" stroke={C.white} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ) },
  // LMS: уроки и успеваемость
  lms: { background: C.sky, drawing: (
    <>
      <Window fill={C.white} dots={C.sky} />
      <rect x="40" y="58" width="60" height="142" fill={C.soft} />
      <Lines items={[[52, 74, 34, C.blue], [52, 92, 34, C.sky], [52, 110, 34, C.sky], [118, 70, 70, C.dark]]} />
      {[[122, 40], [150, 62], [178, 50], [206, 78], [234, 92]].map(([x, h]) => <rect key={x} x={x} y={190 - h} width="18" height={h} rx="5" fill={h > 70 ? C.blue : C.sky} />)}
    </>
  ) },
}

function Scene({ name }) {
  const { background, drawing } = scenes[name]

  return (
    <svg className="scene" viewBox="0 0 320 180" aria-hidden="true">
      <rect width="320" height="180" fill={background} />
      {drawing}
    </svg>
  )
}

export default Scene

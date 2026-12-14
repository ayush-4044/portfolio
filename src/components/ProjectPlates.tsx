/**
 * Schematic plates for each case study. These are diagrams of how each project
 * works according to the resume, not product screenshots, and are captioned as such.
 */

type LitProps = { lit?: boolean }

export function JarSchematic({ lit = false }: LitProps) {
  return (
    <svg
      viewBox="0 0 600 520"
      className={`sch ${lit ? 'sch--lit' : 'sch--dim'}`}
      role={lit ? 'img' : undefined}
      aria-hidden={lit ? undefined : true}
      aria-label={
        lit
          ? 'Diagram: a jar on a Bluetooth scale sends readings over Classic Bluetooth to Kotlin code on the phone, which streams them through EventChannel to a Flutter gauge showing up to 2 kg.'
          : undefined
      }
    >
      {/* scale + jar */}
      <rect x="40" y="400" width="200" height="18" rx="4" className="sch-line" />
      <path d="M60 418 L220 418 L232 452 L48 452 Z" className="sch-line" />
      <rect x="115" y="428" width="50" height="14" rx="2" className="sch-accent" />
      <path
        d="M90 400 L90 300 Q90 285 105 282 L105 262 L175 262 L175 282 Q190 285 190 300 L190 400 Z"
        className="sch-line"
      />
      <rect x="98" y="248" width="84" height="14" rx="3" className="sch-line" />
      <path d="M92 332 L188 332" className="sch-dash" />

      {/* radio */}
      <path d="M250 318 Q266 340 250 362" className="sch-accent" />
      <path d="M264 304 Q288 340 264 376" className="sch-accent" />
      <path d="M278 290 Q310 340 278 390" className="sch-accent" />
      <path d="M300 352 L386 388" className="sch-dash" />

      {/* phone */}
      <rect x="360" y="40" width="200" height="420" rx="28" className="sch-line" />
      <rect x="374" y="70" width="172" height="360" rx="14" className="sch-line sch-faint" />
      <path d="M400 200 A60 60 0 0 1 520 200" className="sch-accent sch-thick" />
      <path d="M460 200 L496 164" className="sch-line sch-thick" />
      <circle cx="460" cy="200" r="5" className="sch-fill" />
      <path d="M384 262 L536 262" className="sch-dash" />
      <path d="M430 350 L430 282 M424 292 L430 282 L436 292" className="sch-line" />
      <path d="M490 282 L490 350 M484 340 L490 350 L496 340" className="sch-line" />
      <rect x="388" y="362" width="144" height="54" rx="6" className="sch-line" />

      {lit && (
        <g className="sch-text">
          <text x="398" y="222">0</text>
          <text x="500" y="222">2 kg</text>
          <text x="438" y="244" className="sch-text-accent">LIVE</text>
          <text x="400" y="384">KOTLIN</text>
          <text x="400" y="402" className="sch-text-dim">BluetoothSocket</text>
          <text x="364" y="318" className="sch-text-dim" textAnchor="end">EventChannel</text>
          <text x="500" y="318" className="sch-text-dim">Method-</text>
          <text x="500" y="332" className="sch-text-dim">Channel</text>
          <text x="400" y="100" className="sch-text-dim">FLUTTER UI</text>

          <text x="40" y="70" className="sch-text-accent">① Classic Bluetooth (SPP)</text>
          <text x="40" y="88" className="sch-text-dim">Weighing machine → phone</text>
          <text x="40" y="128" className="sch-text-accent">② Native read loop</text>
          <text x="40" y="146" className="sch-text-dim">Kotlin owns the socket</text>
          <text x="40" y="186" className="sch-text-accent">③ Stream to Flutter</text>
          <text x="40" y="204" className="sch-text-dim">EventChannel, in real time</text>
          <text x="362" y="26" className="sch-text-red">MOCK-DATA MODE · NO HARDWARE NEEDED</text>
          <text x="48" y="478" className="sch-text-dim">JAR ON SCALE · UP TO 2 KG</text>
        </g>
      )}
    </svg>
  )
}

export function SkorxSchematic() {
  return (
    <svg viewBox="0 0 520 480" className="sch sch--lit" role="img" aria-label="Diagram: a two-button plus and minus Bluetooth remote sends score changes over RFCOMM to the Skorx scoreboard.">
      <rect x="50" y="90" width="150" height="290" rx="64" className="sch-line" />
      <circle cx="125" cy="180" r="40" className="sch-accent sch-thick" />
      <circle cx="125" cy="290" r="40" className="sch-line sch-thick" />
      <path d="M125 162 V198 M107 180 H143" className="sch-accent sch-thick" />
      <path d="M107 290 H143" className="sch-line sch-thick" />
      <path d="M212 210 C 240 200, 250 200, 270 205" className="sch-dash" />
      <path d="M212 260 C 240 270, 250 270, 270 262" className="sch-dash" />
      <rect x="276" y="110" width="200" height="250" rx="10" className="sch-line" />
      <path d="M276 160 H476 M376 160 V300" className="sch-line sch-faint" />
      <path d="M276 300 H476" className="sch-line sch-faint" />
      <g className="sch-text">
        <text x="292" y="142">MATCH · LIVE</text>
        <text x="326" y="250" className="sch-big" textAnchor="middle">00</text>
        <text x="426" y="250" className="sch-big sch-text-accent" textAnchor="middle">00</text>
        <text x="292" y="324" className="sch-text-dim">SINGLES · DOUBLES</text>
        <text x="292" y="342" className="sch-text-dim">MIXED</text>
        <text x="226" y="194" className="sch-text-red">RFCOMM</text>
        <text x="50" y="414" className="sch-text-dim">IOT REMOTE · +/−</text>
        <text x="276" y="392" className="sch-text-dim">TOURNAMENTS · RANKINGS · HISTORY</text>
      </g>
    </svg>
  )
}

export function CroccoSchematic() {
  const nodes = [
    { x: 92, y: 110, t: 'CLIENT' },
    { x: 428, y: 110, t: 'MEMBER' },
    { x: 428, y: 370, t: 'MEMBER' },
    { x: 92, y: 370, t: 'CLIENT' },
  ]
  return (
    <svg viewBox="0 0 520 480" className="sch sch--lit" role="img" aria-label="Diagram: clients and members connect to a central API through REST requests and a live socket channel.">
      {nodes.map((n, i) => (
        <g key={i}>
          <path d={`M${n.x} ${n.y} L260 240`} className={i % 2 ? 'sch-accent sch-thick' : 'sch-dash'} />
          <rect x={n.x - 42} y={n.y - 22} width="84" height="44" rx="22" className="sch-line sch-bg" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" className="sch-text">
            {n.t}
          </text>
        </g>
      ))}
      <circle cx="260" cy="240" r="54" className="sch-line sch-bg sch-thick" />
      <text x="260" y="236" textAnchor="middle" className="sch-text">PROJECTS</text>
      <text x="260" y="254" textAnchor="middle" className="sch-text sch-text-dim">API</text>
      <g className="sch-text">
        <path d="M50 438 H90" className="sch-dash" />
        <text x="100" y="442" className="sch-text-dim">REST · REQUEST / RESPONSE</text>
        <path d="M50 464 H90" className="sch-accent sch-thick" />
        <text x="100" y="468" className="sch-text-dim">SOCKET · LIVE COLLABORATION</text>
      </g>
    </svg>
  )
}

export function SaffranovaSchematic() {
  return (
    <svg viewBox="0 0 520 480" className="sch sch--lit" role="img" aria-label="Diagram: an IoT device reports readings such as temperature through a REST API to the Saffranova app after login.">
      <rect x="40" y="170" width="150" height="130" rx="8" className="sch-line" />
      <circle cx="80" cy="210" r="6" className="sch-fill-red" />
      <path d="M70 260 H160 M70 278 H130" className="sch-line sch-faint" />
      <path d="M200 236 H300" className="sch-accent sch-thick" />
      <path d="M290 228 L302 236 L290 244" className="sch-accent sch-thick" />
      <rect x="312" y="60" width="170" height="360" rx="26" className="sch-line" />
      <rect x="352" y="110" width="90" height="70" rx="6" className="sch-line sch-faint" />
      <path d="M380 110 V96 a17 17 0 0 1 34 0 V110" className="sch-line sch-faint" />
      <path d="M332 230 H462" className="sch-dash" />
      <g className="sch-text">
        <text x="56" y="200">DEVICE</text>
        <text x="216" y="222" className="sch-text-red">REST</text>
        <text x="397" y="152" textAnchor="middle" className="sch-text-dim">LOGIN</text>
        <text x="332" y="270" className="sch-text-dim">TEMPERATURE</text>
        <text x="332" y="330" className="sch-big sch-text-accent">—°</text>
        <text x="332" y="380" className="sch-text-dim">LIVE · DYNAMIC</text>
      </g>
    </svg>
  )
}

export function RentalSchematic() {
  return (
    <svg viewBox="0 0 520 480" className="sch sch--lit" role="img" aria-label="Diagram: three screens built from Flutter's ListView, GridView and TabBarView widgets.">
      {/* ListView */}
      <rect x="20" y="70" width="146" height="300" rx="18" className="sch-line" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="34" y={100 + i * 50} width="118" height="38" rx="4" className="sch-line sch-faint" />
      ))}
      {/* GridView */}
      <rect x="187" y="70" width="146" height="300" rx="18" className="sch-line" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={201 + (i % 2) * 61}
          y={100 + Math.floor(i / 2) * 84}
          width="56"
          height="74"
          rx="4"
          className={i === 1 ? 'sch-accent' : 'sch-line sch-faint'}
        />
      ))}
      {/* TabBarView */}
      <rect x="354" y="70" width="146" height="300" rx="18" className="sch-line" />
      <path d="M354 120 H500 M403 92 V120 M452 92 V120" className="sch-line sch-faint" />
      <path d="M362 118 H398" className="sch-accent sch-thick" />
      <rect x="368" y="138" width="118" height="120" rx="4" className="sch-line sch-faint" />
      <path d="M368 282 H486 M368 302 H460" className="sch-line sch-faint" />
      <g className="sch-text">
        <text x="20" y="404">LISTVIEW</text>
        <text x="187" y="404">GRIDVIEW</text>
        <text x="354" y="404">TABBARVIEW</text>
        <text x="20" y="430" className="sch-text-dim">LISTINGS → BOOKING → AUTH, WITH ERROR HANDLING</text>
      </g>
    </svg>
  )
}

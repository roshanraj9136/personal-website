import { Icon } from './Icons'

export default function ProjectVisual({ id }: { id: string }) {
  if (id === 'minilang')
    return (
      <div className="project-visual visual-compiler" aria-hidden="true">
        <div className="code-window">
          <div className="window-bar">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span>fibonacci.mini</span>
            <Icon name="code" width="14" />
          </div>
          <div className="code-body">
            <div className="line-numbers">
              1<br />2<br />3<br />4<br />5<br />6
            </div>
            <pre>
              <span className="syntax-purple">int</span>
              {' fibonacci('}
              <span className="syntax-purple">int</span>
              {' n) {\n  '}
              <span className="syntax-purple">if</span>
              {' (n <= '}
              <span className="syntax-peach">1</span>
              {') '}
              <span className="syntax-purple">return</span>
              {' n;\n  '}
              <span className="syntax-purple">return</span>
              {' fibonacci(n - '}
              <span className="syntax-peach">1</span>
              {')\n       + fibonacci(n - '}
              <span className="syntax-peach">2</span>
              {');\n}\n'}
              <span className="syntax-comment">
                {'// From source to something real.'}
              </span>
            </pre>
          </div>
          <div className="code-output">
            <Icon name="terminal" width="14" />
            <span>Compiled to WebAssembly</span>
            <span className="output-success">
              <Icon name="check" width="12" /> Ready
            </span>
          </div>
        </div>
        <span className="visual-sticker">
          Built from scratch <span>✳</span>
        </span>
      </div>
    )
  if (id === 'load-balancer')
    return (
      <div className="project-visual visual-network" aria-hidden="true">
        <div className="network-diagram">
          <div className="request-source">
            <span />
            <span />
            <span />
            <p>Incoming requests</p>
          </div>
          <svg className="network-lines" viewBox="0 0 440 190">
            <path d="M62 95H175M255 95H298Q310 95 310 83V40Q310 28 322 28H366M255 95H366M255 95H298Q310 95 310 107V150Q310 162 322 162H366" />
            <circle r="3" cx="131" cy="95" />
            <circle r="3" cx="338" cy="28" />
            <circle r="3" cx="338" cy="95" />
            <circle r="3" cx="338" cy="162" />
          </svg>
          <div className="load-core">
            <Icon name="branch" width="27" height="27" />
            <span>Go</span>
          </div>
          <div className="server-stack">
            {['Backend A', 'Backend B', 'Backend C'].map((label) => (
              <div key={label}>
                <span className="server-slots">
                  ▰<br />▰
                </span>
                <span>{label}</span>
                <i />
              </div>
            ))}
          </div>
        </div>
        <div className="network-foot">
          <span>
            <i /> Fault-tolerant by design
          </span>
          <span>2,500 concurrent users</span>
        </div>
      </div>
    )
  if (id === 'algorace')
    return (
      <div className="project-visual visual-race" aria-hidden="true">
        <div className="race-window">
          <div className="race-top">
            <span className="race-brand">
              AlgoRace<span>▰</span>
            </span>
            <span className="live-badge">
              <i /> 1v1 arena
            </span>
          </div>
          <div className="race-players">
            <div>
              <span className="player-avatar avatar-purple">
                <Icon name="terminal" />
              </span>
              <span>You</span>
              <div className="race-progress">
                <i />
              </div>
              <small>8 / 10 test cases</small>
            </div>
            <span className="versus">vs</span>
            <div>
              <span className="player-avatar avatar-peach">
                <Icon name="code" />
              </span>
              <span>Opponent</span>
              <div className="race-progress opponent">
                <i />
              </div>
              <small>6 / 10 test cases</small>
            </div>
          </div>
          <div className="race-bottom">
            <span>Same problem. Real competition.</span>
            <span>
              Socket.IO <i />
            </span>
          </div>
        </div>
      </div>
    )
  return (
    <div className="project-visual visual-medical" aria-hidden="true">
      <div className="signal-grid" />
      <div className="signal-caption">
        <span>
          <i /> NISHAD
        </span>
        <span>A signal. A possibility.</span>
      </div>
      <svg className="signal-wave" viewBox="0 0 540 150">
        <defs>
          <linearGradient id="signal-color">
            <stop stopColor="#76c5ac" stopOpacity="0" />
            <stop offset=".25" stopColor="#76c5ac" />
            <stop offset=".75" stopColor="#b7edcf" />
            <stop offset="1" stopColor="#76c5ac" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="signal-ghost"
          d="M0 88C35 88 38 57 57 57S79 95 104 95S132 34 154 34S181 111 206 111S230 70 251 70S273 91 291 91S321 24 343 24S371 109 394 109S422 63 443 63S463 89 483 89H540"
        />
        <path d="M0 90H65L80 84L94 91H128L144 71L157 98L173 25L190 129L205 75L220 90H272L290 80L305 92H337L352 70L367 98L384 26L400 128L415 76L430 90H540" />
      </svg>
      <div className="signal-labels">
        <span>Wavelength 1</span>
        <span>Wavelength 2</span>
        <span>Wavelength 3</span>
      </div>
      <div className="medical-chip">
        <span>Non-invasive screening</span>
        <strong>Video → signal → insight</strong>
      </div>
    </div>
  )
}

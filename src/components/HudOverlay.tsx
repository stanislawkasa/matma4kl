import { AnimatePresence, motion } from 'framer-motion';
import { SHOTS, ShotSpec } from '../data/storyboard';
import { MathFormula } from './MathFormula';

interface HudOverlayProps {
  currentShot: number;
  reducedMotion: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

const CHEATSHEET_FORMULAS = [
  { label: 'Średnia arytmetyczna', tex: String.raw`\bar{x} = \dfrac{x_1 + \dots + x_n}{n}` },
  { label: 'Średnia ważona', tex: String.raw`\bar{x}_w = \dfrac{w_1 x_1 + \dots + w_n x_n}{w_1 + \dots + w_n}` },
  {
    label: 'Mediana',
    tex: String.raw`\text{Me} = \begin{cases} x_{(n+1)/2} & n\text{ niep.} \\ \dfrac{x_{n/2}+x_{n/2+1}}{2} & n\text{ parz.} \end{cases}`,
  },
  { label: 'Dominanta', tex: String.raw`D = \text{najczęstsza wartość}` },
  { label: 'Prawdopodobieństwo', tex: String.raw`P(A) = \dfrac{|A|}{|\Omega|},\; 0 \le P(A) \le 1` },
  { label: 'Zdarzenie przeciwne', tex: String.raw`P(A') = 1 - P(A)` },
  { label: 'Suma zdarzeń', tex: String.raw`P(A \cup B) = P(A)+P(B)-P(A \cap B)` },
  { label: 'Warunkowe', tex: String.raw`P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}` },
];

export function HudOverlay({
  currentShot,
  reducedMotion,
  onPrev,
  onNext,
  onSelect,
}: HudOverlayProps) {
  const shot: ShotSpec = SHOTS[currentShot] ?? SHOTS[0];
  const progress = ((currentShot + 1) / SHOTS.length) * 100;

  const enterOffset =
    shot.align === 'left' ? { x: -24, y: 0 } : shot.align === 'right' ? { x: 24, y: 0 } : { x: 0, y: 18 };

  return (
    <div className="hud-layer">
      <div className={`hud-stage-content align-${shot.align}`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={shot.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, ...enterOffset }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: reducedMotion ? 0.08 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-panel ${shot.isHero ? 'hero-glass' : ''} ${shot.isCheatsheet ? 'wide' : ''}`}
          >
            <div className={`glass-kicker ${shot.kickerTone === 'danger' ? 'danger' : ''}`}>
              <span>{shot.kicker}</span>
              {shot.sampleTag && <span className="sample-tag">{shot.sampleTag}</span>}
            </div>

            {shot.isHero ? (
              <>
                <h1 className="glass-title hero-title">{shot.title}</h1>
                <p className="glass-body" style={{ fontSize: 18, marginBottom: 22 }}>
                  {shot.subtitle}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Autor
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 600 }}>{shot.body}</div>
                  </div>
                  <button
                    type="button"
                    onClick={onNext}
                    style={{
                      padding: '10px 18px',
                      borderRadius: 999,
                      border: '1px solid rgba(52, 211, 153, 0.5)',
                      background: 'rgba(16, 185, 129, 0.18)',
                      color: '#f8fafc',
                      fontWeight: 600,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    Dalej (→ / Spacja)
                  </button>
                </div>
              </>
            ) : shot.isCheatsheet ? (
              <>
                <h2 className="glass-title" style={{ marginBottom: 4 }}>
                  Ściąga ze wszystkich wzorów
                </h2>
                <div className="cheatsheet-grid">
                  {CHEATSHEET_FORMULAS.map((f) => (
                    <div key={f.label} className="cheatsheet-cell">
                      <div className="cheatsheet-cell-label">{f.label}</div>
                      <div style={{ fontSize: '0.86em' }}>
                        <MathFormula display tex={f.tex} />
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    paddingTop: 6,
                    color: 'var(--accent-bright)',
                  }}
                >
                  „{shot.title}”
                </div>
              </>
            ) : (
              <>
                <h2 className="glass-title">{shot.title}</h2>
                {shot.body && <p className="glass-body">{shot.body}</p>}

                {shot.formulas?.map((f, idx) => (
                  <div key={idx} className={`glass-formula-box ${f.tone ?? ''}`}>
                    <MathFormula display tex={f.tex} />
                  </div>
                ))}

                {shot.stats && (
                  <div
                    className="glass-stat-row"
                    style={{
                      gridTemplateColumns:
                        shot.stats.length === 1 ? '1fr' : 'repeat(2, minmax(0, 1fr))',
                    }}
                  >
                    {shot.stats.map((st) => (
                      <div key={st.label} className={`glass-stat ${st.tone ?? ''}`}>
                        <div className="glass-stat-label">{st.label}</div>
                        <div
                          className="glass-stat-val"
                          style={{
                            color:
                              st.tone === 'accent'
                                ? 'var(--accent-bright)'
                                : st.tone === 'danger'
                                ? 'var(--danger-bright)'
                                : 'var(--text-primary)',
                          }}
                        >
                          {st.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {shot.note && (
                  <div className={`glass-note ${shot.noteTone === 'danger' ? 'danger' : ''}`}>
                    {shot.note}
                  </div>
                )}

                {shot.econ && (
                  <div className="glass-econ">
                    <div className="glass-econ-label">{shot.econ.label}</div>
                    <div className="glass-econ-title">{shot.econ.title}</div>
                    <div className="glass-econ-text">{shot.econ.text}</div>
                    {shot.econ.source && <div className="glass-econ-source">Źródło: {shot.econ.source}</div>}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Discreet bottom progress indicator */}
      <nav className="progress-dock" aria-label="Postęp prezentacji">
        <button
          type="button"
          className="nav-arrow-btn"
          onClick={onPrev}
          disabled={currentShot === 0}
          aria-label="Poprzednie ujęcie"
        >
          ←
        </button>

        <div className="progress-dots">
          {SHOTS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`progress-dot ${idx === currentShot ? 'active' : ''}`}
              onClick={() => onSelect(idx)}
              aria-label={`Ujęcie ${s.code}: ${s.title}`}
              title={`${s.code}. ${s.title}`}
            />
          ))}
        </div>

        <div className="progress-track" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <span className="progress-counter">
          {shot.code} / {String(SHOTS.length).padStart(2, '0')}
        </span>

        <button
          type="button"
          className="nav-arrow-btn"
          onClick={onNext}
          disabled={currentShot === SHOTS.length - 1}
          aria-label="Następne ujęcie"
        >
          →
        </button>
      </nav>
    </div>
  );
}

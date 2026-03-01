import { useState, useCallback } from 'react'

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] }
    }
  }
  return null
}

function Cell({ value, onClick, isWinning, disabled }) {
  const isX = value === 'X'
  const isO = value === 'O'
  const winningClass = isWinning ? 'ki-pulse border-[var(--color-dbz-gold)] bg-[rgba(255,215,0,0.15)]' : ''

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        aspect-square w-full min-w-0 rounded-xl border-2 border-[var(--color-dbz-panel)]
        bg-[var(--color-dbz-panel)] text-4xl font-bold transition-all duration-200
        hover:border-[var(--color-dbz-ki)] hover:bg-[rgba(0,212,255,0.08)]
        disabled:cursor-not-allowed disabled:opacity-90
        cell-glow flex items-center justify-center
        ${value ? 'cursor-default' : ''}
        ${winningClass}
      `}
    >
      {isX && (
        <span className="animate-power-up text-[var(--color-dbz-orange)] drop-shadow-[0_0_10px_var(--color-dbz-orange-glow)]" title="Kamehameha">
          ✕
        </span>
      )}
      {isO && (
        <span className="animate-power-up text-[var(--color-dbz-ki)] drop-shadow-[0_0_10px_var(--color-dbz-ki-glow)]" title="Galick Gun">
          ○
        </span>
      )}
    </button>
  )
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const winnerInfo = calculateWinner(squares)
  const isDraw = !winnerInfo && squares.every(Boolean)
  const gameOver = !!winnerInfo || isDraw

  const handleClick = useCallback((i) => {
    if (squares[i] || calculateWinner(squares)) return
    const next = [...squares]
    next[i] = xIsNext ? 'X' : 'O'
    setSquares(next)
    setXIsNext(!xIsNext)
  }, [squares, xIsNext])

  const reset = useCallback(() => {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }, [])

  const status = winnerInfo
    ? `K.O.! ${winnerInfo.player === 'X' ? 'Kamehameha' : 'Galick Gun'} wins!`
    : isDraw
      ? 'Draw! Power levels equal!'
      : `${xIsNext ? 'Kamehameha' : 'Galick Gun'}'s turn`

  return (
    <div className="dbz-bg min-h-screen py-8 px-4 flex flex-col items-center">
      <header className="text-center mb-8">
        <p className="font-[var(--font-mono)] text-sm tracking-[0.4em] uppercase text-[var(--color-dbz-ki)]/80 mb-2">Jamie</p>
        <h1 className="font-[var(--font-display)] text-5xl md:text-7xl tracking-widest text-[var(--color-dbz-gold)] drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]">
          TIC TAC TOE
        </h1>
        <p className="font-[var(--font-mono)] text-sm md:text-base mt-2 text-[var(--color-dbz-ki-glow)] tracking-[0.3em] uppercase">
          Dragon Ball Z
        </p>
      </header>

      <div className="mb-6 rounded-xl border-2 border-[var(--color-dbz-orange)] bg-[var(--color-dbz-panel)] px-6 py-3 shadow-[0_0_25px_rgba(255,107,0,0.3)]">
        <p className={`font-[var(--font-mono)] text-lg font-bold ${winnerInfo ? 'text-[var(--color-dbz-gold)]' : 'text-white'}`}>
          {status}
        </p>
      </div>

      <div className="w-full max-w-sm grid grid-cols-3 gap-3 p-4 rounded-2xl border-2 border-[var(--color-dbz-ki)] bg-[rgba(0,212,255,0.05)] shadow-[0_0_40px_rgba(0,212,255,0.15)]">
        {squares.map((val, i) => (
          <Cell
            key={i}
            value={val}
            onClick={() => handleClick(i)}
            isWinning={winnerInfo?.line?.includes(i)}
            disabled={gameOver}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-8 font-[var(--font-mono)] font-bold uppercase tracking-widest px-8 py-3 rounded-xl border-2 border-[var(--color-dbz-red)] text-[var(--color-dbz-red)] bg-transparent hover:bg-[var(--color-dbz-red)] hover:text-white transition-all duration-200 shadow-[0_0_15px_rgba(230,57,70,0.3)]"
      >
        Fight Again
      </button>

      <footer className="mt-auto pt-8 text-[var(--color-dbz-ki)]/60 text-sm">
        X = Kamehameha · O = Galick Gun
      </footer>
    </div>
  )
}

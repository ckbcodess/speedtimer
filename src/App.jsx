import React from 'react'
import Timer from './components/Timer'
import Scramble from './components/Scramble'
import { useTimer } from './hooks/useTimer'
import './App.css'

function App() {
  const { time, formattedTime, timerState } = useTimer();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">

      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-emerald-500/10 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />

      {/* Header / Brand */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-gradient-to-br from-emerald-400 to-cyan-500 rotate-12 flex items-center justify-center shadow-lg shadow-emerald-500/20" />
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
          Cube<span className="text-slate-100">Velocity</span>
        </h1>
      </div>

      {/* Main Interface */}
      <div className="z-10 w-full max-w-5xl flex flex-col items-center">
        <Scramble timerState={timerState} />
        <Timer formattedTime={formattedTime} timerState={timerState} />
      </div>

    </div>
  )
}

export default App

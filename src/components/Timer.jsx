import React from 'react';

const Timer = ({ formattedTime, timerState }) => {
    // Determine timer color based on state
    let textColor = 'text-slate-50'; // Default
    if (timerState === 'HOLD_RED') textColor = 'text-rose-500';
    if (timerState === 'HOLD_GREEN') textColor = 'text-emerald-400';

    return (
        <div className="flex flex-col items-center justify-center p-8 select-none">
            <div className={`font-mono text-[7rem] md:text-[12rem] font-extrabold ${textColor} tracking-tight tabular-nums transition-colors duration-150 drop-shadow-lg`}>
                {formattedTime}
            </div>

            <div className="mt-2 md:mt-8 h-8 flex items-center text-slate-400 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-center transition-opacity duration-300">
                {timerState === 'IDLE' && 'Hold SPACE to start'}
                {timerState === 'HOLD_RED' && 'Wait for green...'}
                {timerState === 'HOLD_GREEN' && 'Release to start!'}
                {timerState === 'RUNNING' && 'Solving...'}
                {timerState === 'STOPPED' && 'Press or Hold SPACE to reset'}
            </div>
        </div>
    );
};

export default Timer;

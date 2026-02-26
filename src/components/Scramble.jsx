import React, { useState, useEffect } from 'react';
import { generateScramble } from '../lib/min2phase';

const Scramble = ({ timerState }) => {
    const [scramble, setScramble] = useState('');

    // Generate a new scramble on mount and every time timer transitions to STOPPED.
    useEffect(() => {
        if (timerState === 'STOPPED') {
            setScramble(generateScramble());
        }
    }, [timerState]);

    useEffect(() => {
        // Initial scramble
        setScramble(generateScramble());
    }, []);

    return (
        <div className="w-full max-w-4xl px-6 py-6 text-center bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-2xl mb-8 relative overflow-hidden group">
            {/* Subtle shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />

            <h2 className="text-xl md:text-3xl font-medium text-slate-200 tracking-[0.1em] font-mono leading-relaxed break-words px-4">
                {scramble || 'Loading...'}
            </h2>
        </div>
    );
};

export default Scramble;

import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = () => {
    const [time, setTime] = useState(0);
    const [timerState, setTimerState] = useState('IDLE'); // IDLE, HOLD_RED, HOLD_GREEN, RUNNING, STOPPED

    const startTimeRef = useRef(0);
    const animationFrameRef = useRef(null);
    const holdTimeoutRef = useRef(null);
    const timerStateRef = useRef('IDLE'); // Keep track immediately to avoid stale closures
    const isHoldingRef = useRef(false);

    const updateState = (newState) => {
        timerStateRef.current = newState;
        setTimerState(newState);
    };

    const updateRunningTime = useCallback(() => {
        setTime(Date.now() - startTimeRef.current);
        animationFrameRef.current = requestAnimationFrame(updateRunningTime);
    }, []);

    const handleKeyDown = useCallback((e) => {
        // Only react to spacebar, prevent default scroll
        if (e.code === 'Space') {
            e.preventDefault();
            if (e.repeat) return; // Prevent repeated keydowns

            const state = timerStateRef.current;

            if (state === 'RUNNING') {
                // Stop timer
                cancelAnimationFrame(animationFrameRef.current);
                setTime(Date.now() - startTimeRef.current);
                updateState('STOPPED');
            } else if (!isHoldingRef.current && (state === 'IDLE' || state === 'STOPPED')) {
                isHoldingRef.current = true;
                updateState('HOLD_RED');
                setTime(0); // reset time visually

                holdTimeoutRef.current = setTimeout(() => {
                    if (timerStateRef.current === 'HOLD_RED') {
                        updateState('HOLD_GREEN');
                    }
                }, 300);
            }
        }
    }, []);

    const handleKeyUp = useCallback((e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            isHoldingRef.current = false;
            const state = timerStateRef.current;

            if (state === 'HOLD_RED') {
                clearTimeout(holdTimeoutRef.current);
                updateState('IDLE');
            } else if (state === 'HOLD_GREEN') {
                updateState('RUNNING');
                startTimeRef.current = Date.now();
                animationFrameRef.current = requestAnimationFrame(updateRunningTime);
            }
        }
    }, [updateRunningTime]);

    useEffect(() => {
        // Adding event listeners
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            clearTimeout(holdTimeoutRef.current);
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        };
    }, [handleKeyDown, handleKeyUp]);

    // Format the time as minutes:seconds.centiseconds
    const getFormattedTime = () => {
        const totalCentiseconds = Math.floor(time / 10);
        const msStr = (totalCentiseconds % 100).toString().padStart(2, '0');
        const totalSeconds = Math.floor(totalCentiseconds / 100);
        const secStr = (totalSeconds % 60).toString();
        const minutes = Math.floor(totalSeconds / 60);

        if (minutes > 0) {
            return `${minutes}:${secStr.padStart(2, '0')}.${msStr}`;
        }
        return `${secStr}.${msStr}`;
    };

    return { time, formattedTime: getFormattedTime(), timerState };
};

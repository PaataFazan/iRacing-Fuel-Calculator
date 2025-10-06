
import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { TRACKS, TRACK_CATEGORIES } from './constants/tracks';
import type { CalculationResult, CalculationInputs } from './types';
import { translations } from './lib/translations';

declare const html2canvas: any;

const FuelIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M13.5,4A1.5,1.5 0 0,0 12,5.5V9.83L9.41,7.24C9.03,6.85 8.39,6.85 8,7.24C7.61,7.63 7.61,8.27 8,8.66L12.59,13.24C12.97,13.63 13.6,13.63 14,13.24L18.59,8.66C18.97,8.27 18.97,7.63 18.59,7.24C18.2,6.85 17.56,6.85 17.17,7.24L14.5,9.83V5.5A1.5,1.5 0 0,0 13.5,4M7,2H17A2,2 0 0,1 19,4V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V4A2,2 0 0,1 7,2M7,4V20H17V4H7Z" />
  </svg>
);

const InfoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" />
    </svg>
);

const PitStopIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.3,4.2C17.8,3.7 17.2,3.3 16.5,3.1C15.8,2.9 15.1,2.8 14.3,2.8C13.2,2.8 12,3.2 11.2,4C10.3,4.8 9.8,5.9 9.8,7.1C9.8,8.4 10.3,9.5 11.2,10.3C12,11.1 13.2,11.5 14.3,11.5C15.1,11.5 15.8,11.4 16.5,11.2C17.2,11 17.8,10.6 18.3,10.1L16.9,8.7C16.6,9 16.3,9.2 15.9,9.4C15.5,9.5 15,9.6 14.3,9.6C13.6,9.6 13,9.4 12.5,8.9C12,8.4 11.7,7.8 11.7,7.1C11.7,6.4 12,5.8 12.5,5.3C13,4.8 13.6,4.6 14.3,4.6C15,4.6 15.5,4.7 15.9,4.9C16.3,5.1 16.6,5.3 16.9,5.6L18.3,4.2M6,6.2V21.5H8V15.7H10.5L13.1,21.5H15.8L12.8,15.1C13.7,14.6 14.4,13.9 14.9,13C15.4,12.1 15.7,11.1 15.7,10C15.7,8.6 15.2,7.4 14.3,6.5C13.4,5.6 12.2,5.1 10.8,5.1H8V6.2H10.8C11.7,6.2 12.4,6.5 13,7.1C13.6,7.7 13.8,8.5 13.8,9.5C13.8,10.5 13.6,11.3 13.1,11.9C12.5,12.5 11.8,12.8 10.8,12.8H8V6.2H6Z" />
    </svg>
);

const TargetIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12A10 10 0 0 0 12 2M12 4A8 8 0 0 1 20 12A8 8 0 0 1 12 20A8 8 0 0 1 4 12A8 8 0 0 1 12 4M12 6A6 6 0 0 0 6 12A6 6 0 0 0 12 18A6 6 0 0 0 18 12A6 6 0 0 0 12 6M12 8A4 4 0 0 1 16 12A4 4 0 0 1 12 16A4 4 0 0 1 8 12A4 4 0 0 1 12 8M12 10A2 2 0 0 0 10 12A2 2 0 0 0 12 14A2 2 0 0 0 14 12A2 2 0 0 0 12 10Z" />
    </svg>
);

const TimerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M12.5 7H11V12.5L16.25 15.3L17 14.05L12.5 11.5V7Z" />
    </svg>
);

const LapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 9V2L10 4L12 6V9M12 15V22L14 20L12 18V15M9 12H2L4 10L6 12H9M15 12H22L20 14L18 12H15M11.5 11.5L9 9L11.5 6.5L14 9L11.5 11.5M12.5 12.5L15 15L12.5 17.5L10 15L12.5 12.5Z" />
    </svg>
);

const TankIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 9.5C20 10.3 19.3 11 18.5 11H18V13H16.5V11H7.5V13H6V11H5.5C4.7 11 4 10.3 4 9.5V6.5C4 5.7 4.7 5 5.5 5H18.5C19.3 5 20 5.7 20 6.5V9.5M18.5 6H5.5V9.5H18.5V6M3 14H21V19H3V14M5 15V18H8V15H5Z" />
    </svg>
);

const SaveIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" />
    </svg>
);

const LoadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" />
    </svg>
);

const ResetIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,4C14.1,4 16.1,4.8 17.6,6.3C20.7,9.4 20.7,14.5 17.6,17.6C15.8,19.5 13.3,20.2 10.9,19.9L12.2,18.6C13.8,18.9 15.4,18.4 16.6,17.2C18.9,14.9 18.9,11.1 16.6,8.8C15.4,7.6 13.8,7.1 12.2,7.4L10.9,6.1C11.3,6.1 11.6,6 12,6C12.1,6 12.2,6 12.3,6.1L10.9,4.7C11.3,4.7 11.6,4 12,4M6.3,17.6C3.2,14.5 3.2,9.4 6.3,6.3C8.1,4.5 10.6,3.8 13,4.1L11.7,5.4C10.1,5.1 8.5,5.6 7.3,6.8C5,9.1 5,12.9 7.3,15.2C8.5,16.4 10.1,16.9 11.7,16.6L13,17.9C12.6,17.9 12.3,18 12,18C11.8,18 11.7,18 11.6,17.9L13,19.3C12.6,19.3 12.3,20 12,20C9.8,20 7.8,19.2 6.3,17.6M19,12H21C21,14.8 20,17.4 18.4,19.2L17,17.8C18,16.4 18.7,14.3 19,12M4,12H6C6.3,14.3 7,16.4 8,17.8L6.6,19.2C5,17.4 4,14.8 4,12Z" />
    </svg>
);

const WeatherIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14C0 17.31 2.69 20 6 20H19C21.76 20 24 17.76 24 15C24 12.36 21.95 10.22 19.35 10.04Z" />
    </svg>
);

const FlagIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.4,6H20V16H13L12.6,14H7V21H5V4H14L14.4,6M14,14H18V8H13L13.4,10H14V14Z" />
    </svg>
);

const ShieldIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1Z" />
    </svg>
);

const ThermometerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V12.16A4.95 4.95 0 0 0 13 13A3 3 0 0 1 7 13A3 3 0 0 1 11 10.16V5A1 1 0 0 1 12 4Z" />
    </svg>
);

const WaterDropIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z" />
    </svg>
);

const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.9 20.1,3 19,3H18V1M17,12H12V17H17V12Z" />
    </svg>
);

const ImageIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M8.5,13.5L11,16.5L14.5,12L19,18H5M21,19V5C21,3.89 20.1,3 19,3H5C3.89,3 3,3.89 3,5V19C3,20.1 3.89,21 5,21H19C20.1,21 21,20.1 21,19Z" />
    </svg>
);

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,4.39L17,2.83L18.17,5.83L21.17,7L19.61,9.61L22,12L19.61,14.39L21.17,17.17L18.17,18.17L17,21.17L14.39,19.61L12,22L9.61,19.61L7,21.17L5.83,18.17L2.83,17L4.39,14.39L2,12L4.39,9.61L2.83,7L5.83,5.83L7,2.83L9.61,4.39L12,2Z" />
  </svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22C17.5,22 22,17.5 22,12C21.8,12 17.5,11.7 17.5,11.7C17.5,11.7 17.2,7.5 17.2,7.5C17.2,7.5 12,7.3 12,7.3C12,7.3 11.7,2.8 11.7,2.8C11.7,2.8 12,2 12,2Z" />
  </svg>
);


const InstructionModal: React.FC<{ onClose: () => void; t: any }> = ({ onClose, t }) => {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);
    
    const instructionSteps = [
        { title: t.step1Title, desc: t.step1Desc },
        { title: t.step2Title, desc: t.step2Desc },
        { title: t.step3Title, desc: t.step3Desc },
        { title: t.step4Title, desc: t.step4Desc },
        { title: t.step5Title, desc: t.step5Desc },
    ];

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50 animate-fade-in-fast font-exo" 
            onClick={onClose}
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="modal-title"
        >
            <div 
                className="bg-slate-100 dark:bg-slate-900/80 backdrop-blur-lg border dark:border-cyan-400/20 rounded-xl shadow-2xl dark:shadow-cyan-500/10 max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="modal-title" className="text-2xl sm:text-3xl font-bold text-cyan-500 dark:text-cyan-400 mb-6 text-center font-orbitron title-glow">{t.instructionsTitle}</h2>
                <div className="space-y-4">
                    {instructionSteps.map((step, index) => (
                         <div key={index} className="flex items-start gap-4">
                            <div className="flex-shrink-0 bg-cyan-500 dark:bg-cyan-400 text-slate-900 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg">
                                {index + 1}
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-700 dark:text-slate-200">{step.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <button 
                    onClick={onClose} 
                    aria-label={t.closeButton}
                    className="absolute top-4 right-4 text-slate-500 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-full w-8 h-8 flex items-center justify-center"
                >
                    &times;
                </button>
            </div>
        </div>
    );
};

const Tooltip: React.FC<{ text: string }> = ({ text }) => {
    const [visible, setVisible] = useState(false);
    return (
        <div className="relative flex items-center">
            <button 
                type="button" 
                onMouseEnter={() => setVisible(true)}
                onMouseLeave={() => setVisible(false)}
                onClick={(e) => { e.preventDefault(); setVisible(!visible); }}
                className="ml-2 text-slate-500 hover:text-cyan-500 dark:hover:text-cyan-400 transition"
                aria-label="More info"
            >
                <InfoIcon className="w-4 h-4" />
            </button>
            {visible && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 bg-slate-800/95 backdrop-blur-sm border border-slate-700/30 text-slate-300 text-xs rounded-lg p-3 shadow-lg z-20 dark:bg-slate-900/95 dark:border-cyan-400/30">
                    {text}
                </div>
            )}
        </div>
    );
};

const FuelGauge: React.FC<{
    result: CalculationResult;
    calculationInputs: CalculationInputs;
    t: any;
    unitLabel: string;
}> = ({ result, calculationInputs, t, unitLabel }) => {
    const [simulatedLap, setSimulatedLap] = useState(0);

    useEffect(() => {
        setSimulatedLap(0);
    }, [result]);

    const { currentFuel, fuelPercentage } = useMemo(() => {
        const tankCap = parseFloat(calculationInputs.tankCapacity);
        if (isNaN(tankCap) || tankCap <= 0) return { currentFuel: 0, fuelPercentage: 0 };

        const lastPitStopLap = Math.max(0, ...result.optimalPitLaps.filter(pitLap => pitLap < simulatedLap));
        
        const initialFuelForStint = (lastPitStopLap === 0) 
            ? Math.min(result.safeFuel, tankCap) 
            : tankCap;

        const lapsSinceLastPit = simulatedLap - lastPitStopLap;
        const fuelUsedSinceLastPit = lapsSinceLastPit * result.adjustedFuelPerLap;

        const fuel = Math.max(0, initialFuelForStint - fuelUsedSinceLastPit);
        
        const percentage = (fuel / tankCap) * 100;
        
        return { currentFuel: fuel, fuelPercentage: percentage };
    }, [simulatedLap, result, calculationInputs]);

    let fuelColorClass = 'bg-green-500';
    if (fuelPercentage < 40) fuelColorClass = 'bg-yellow-500';
    if (fuelPercentage < 20) fuelColorClass = 'bg-red-500';

    const totalRaceLaps = result.lapsRemaining;

    return (
        <div className="pt-6 border-t border-slate-300 dark:border-cyan-400/20">
            <h3 className="text-lg font-bold text-center text-cyan-500 dark:text-cyan-400 mb-4 flex items-center justify-center gap-2 font-orbitron title-glow">
                <FuelIcon className="w-6 h-6" />
                {t.raceSimulatorTitle}
            </h3>
            <div className="flex flex-col md:flex-row gap-6 items-center p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg">
                <div className="w-full md:w-1/4 flex flex-col items-center gap-2">
                    <div className="relative w-16 h-48 bg-slate-200 dark:bg-slate-900/80 rounded-lg border-2 border-slate-300 dark:border-cyan-400/30 overflow-hidden hud-element">
                        <div 
                            className={`absolute bottom-0 w-full transition-all duration-300 ${fuelColorClass}`}
                            style={{ height: `${fuelPercentage}%`, boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)' }}
                        ></div>
                        <div className="absolute inset-0 flex flex-col justify-between p-1 text-xs text-slate-500 dark:text-white/50">
                            <span>100%</span>
                            <span>0%</span>
                        </div>
                    </div>
                     <div className="text-center">
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t.currentFuelLabel}</p>
                        <p className="font-bold text-xl text-slate-800 dark:text-slate-200">{currentFuel.toFixed(1)} <span className="text-base text-slate-500 dark:text-slate-400">{unitLabel}</span></p>
                    </div>
                </div>

                <div className="w-full md:w-3/4 flex flex-col justify-center gap-4">
                     <div className="text-center">
                        <p className="text-sm text-slate-500 dark:text-slate-400">{t.currentLapLabel}</p>
                        <p className="font-bold text-xl text-slate-800 dark:text-slate-200">{simulatedLap} / {totalRaceLaps}</p>
                    </div>
                    <div className="relative w-full py-2">
                        <input
                            type="range"
                            min="0"
                            max={totalRaceLaps}
                            value={simulatedLap}
                            onChange={(e) => setSimulatedLap(parseInt(e.target.value, 10))}
                            className="w-full h-2 bg-slate-300 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer range-slider"
                            aria-label="Race lap simulator"
                        />
                        {result.optimalPitLaps.map(pitLap => (
                            <div 
                                key={pitLap}
                                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-cyan-500 dark:bg-cyan-400 rounded-full border-2 border-slate-100 dark:border-slate-900 flex items-center justify-center cursor-pointer group"
                                style={{ left: `calc(${(pitLap / totalRaceLaps) * 100}% - 6px)` }}
                                onClick={() => setSimulatedLap(pitLap)}
                            >
                               <div className="absolute bottom-full mb-2 w-max bg-slate-800 text-white dark:bg-slate-900 text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                   {t.pitStopOnLap} {pitLap}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>Lap 0</span>
                        <span>Lap {totalRaceLaps}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};


const App: React.FC = () => {
  const [language, setLanguage] = useState<'en' | 'ka' | 'ru'>('ka');
  const [track, setTrack] = useState<string>(TRACKS[0].name);
  const [raceDate, setRaceDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [fuelPerLap, setFuelPerLap] = useState<string>('');
  const [safetyLaps, setSafetyLaps] = useState<string>('1');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timePerLap, setTimePerLap] = useState<string>('');
  const [totalTimeRemaining, setTotalTimeRemaining] = useState<string>('');
  const [raceLaps, setRaceLaps] = useState<string>('');
  const [tankCapacity, setTankCapacity] = useState<string>('');
  const [raceDurationMode, setRaceDurationMode] = useState<'time' | 'laps'>('time');
  const [fuelUnit, setFuelUnit] = useState<'liters' | 'gallons'>('liters');
  const [copyButtonText, setCopyButtonText] = useState('');
  const [exportImageButtonText, setExportImageButtonText] = useState('');
  const [calculationInputs, setCalculationInputs] = useState<CalculationInputs | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('theme')) {
        return localStorage.getItem('theme') as 'light' | 'dark';
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'dark';
  });

  // Weather state
  const [trackTemp, setTrackTemp] = useState<string>('');
  const [airTemp, setAirTemp] = useState<string>('');
  const [humidity, setHumidity] = useState<string>('');
  const [tempUnit, setTempUnit] = useState<'celsius' | 'fahrenheit'>('celsius');

  const t = translations[language];
  
  const [hasSavedSettings, setHasSavedSettings] = useState(false);
  const [saveButtonText, setSaveButtonText] = useState(t.saveSettingsButton);
  const [loadButtonText, setLoadButtonText] = useState(t.loadSettingsButton);
  
  const parseTimeToSeconds = useCallback((timeStr: string, context: 'lap' | 'duration'): number => {
    if (!timeStr) return NaN;
    const timePartsStr = timeStr.replace(/,/g, '.').split(/[.:]/);
    const timeParts = timePartsStr.map(parseFloat);
    if (timeParts.some(isNaN) || timeParts.length === 0) return NaN;
    let seconds = 0;
    if (timeParts.length === 3) {
      if (context === 'lap') {
        const lastPartString = timePartsStr[timePartsStr.length - 1] || '';
        seconds = timeParts[0] * 60 + timeParts[1] + (timeParts[2] / Math.pow(10, lastPartString.length));
      } else {
        seconds = timeParts[0] * 3600 + timeParts[1] * 60 + timeParts[2];
      }
    } else if (timeParts.length === 2) {
      seconds = timeParts[0] * 60 + timeParts[1];
    } else if (timeParts.length === 1) {
      seconds = timeParts[0];
    } else {
      return NaN;
    }
    return isNaN(seconds) ? NaN : seconds;
  }, []);

  const runCalculation = useCallback((inputs: CalculationInputs) => {
    setResult(null);
    const fuel = parseFloat(inputs.fuelPerLap);
    const safety = parseFloat(inputs.safetyLaps);
    const tankCap = parseFloat(inputs.tankCapacity);
    let lapsRemaining: number = 0;
    let isValid = true;
    if (isNaN(fuel) || isNaN(safety) || isNaN(tankCap) || fuel <= 0 || safety < 0 || tankCap <= 0) {
        isValid = false;
    }
    if (inputs.raceDurationMode === 'time') {
        const timePerLapSec = parseTimeToSeconds(inputs.timePerLap ?? '', 'lap');
        const totalTimeRemSec = parseTimeToSeconds(inputs.totalTimeRemaining ?? '', 'duration');
        if (isNaN(timePerLapSec) || isNaN(totalTimeRemSec) || timePerLapSec <= 0 || totalTimeRemSec < 0) {
            isValid = false;
        }
        if (isValid) {
            lapsRemaining = Math.ceil(totalTimeRemSec / timePerLapSec);
        }
    } else {
        lapsRemaining = parseFloat(inputs.raceLaps ?? '');
        if (isNaN(lapsRemaining) || lapsRemaining <= 0) {
            isValid = false;
        }
    }
    if (!isValid) {
      alert(t.alert);
      setResult(null);
      setCalculationInputs(null);
      return;
    }
    const baseTrackTempC = 25, baseAirTempC = 20, baseHumidity = 50;
    let finalTrackTemp = parseFloat(inputs.trackTemp), finalAirTemp = parseFloat(inputs.airTemp), finalHumidity = parseFloat(inputs.humidity);
    if (inputs.tempUnit === 'fahrenheit') {
        if (!isNaN(finalTrackTemp)) finalTrackTemp = (finalTrackTemp - 32) * 5 / 9;
        if (!isNaN(finalAirTemp)) finalAirTemp = (finalAirTemp - 32) * 5 / 9;
    }
    finalTrackTemp = isNaN(finalTrackTemp) ? baseTrackTempC : finalTrackTemp;
    finalAirTemp = isNaN(finalAirTemp) ? baseAirTempC : finalAirTemp;
    finalHumidity = isNaN(finalHumidity) ? baseHumidity : finalHumidity;
    const trackTempDelta = finalTrackTemp - baseTrackTempC;
    const airTempDelta = finalAirTemp - baseAirTempC;
    const humidityDelta = finalHumidity - baseHumidity;
    const trackTempFactor = 1 + (trackTempDelta / 10) * 0.01;
    const airTempFactor = 1 - (airTempDelta / 10) * 0.005;
    const humidityFactor = 1 + (humidityDelta / 20) * 0.002;
    const weatherMultiplier = trackTempFactor * airTempFactor * humidityFactor;
    const adjustedFuelPerLap = fuel * weatherMultiplier;
    const finishLaps = lapsRemaining + safety;
    const totalFuel = adjustedFuelPerLap * lapsRemaining;
    const safeFuel = adjustedFuelPerLap * finishLaps;
    const lapsOnFullTank = Math.floor(tankCap / adjustedFuelPerLap);
    const pitStops = finishLaps <= lapsOnFullTank ? 0 : Math.ceil(finishLaps / lapsOnFullTank) - 1;
    let optimalPitLaps: number[] = [];
    if (pitStops > 0) {
        const lapsPerStint = finishLaps / (pitStops + 1);
        for (let i = 1; i <= pitStops; i++) {
            optimalPitLaps.push(Math.round(lapsPerStint * i));
        }
    }
    const lastPitLap = pitStops > 0 ? optimalPitLaps[pitStops - 1] : 0;
    const lapsAfterLastPit = finishLaps - lastPitLap;
    const fuelForLastStop = lapsAfterLastPit * adjustedFuelPerLap;
    const noStopTarget = lapsRemaining > 0 ? tankCap / lapsRemaining : 0;
    setCalculationInputs(inputs);
    setTimeout(() => {
      setResult({
        totalFuel, safeFuel, finishLaps, pitStops, lapsRemaining,
        optimalPitLaps, fuelForLastStop, noStopTarget, adjustedFuelPerLap
      });
    }, 100);
  }, [t, parseTimeToSeconds]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!params.get('fuelPerLap')) {
      return;
    }

    const langParam = params.get('lang');
    if (langParam === 'en' || langParam === 'ka' || langParam === 'ru') {
        setLanguage(langParam);
    }
    
    const inputsFromUrl: CalculationInputs = {
        fuelPerLap: params.get('fuelPerLap') || '',
        safetyLaps: params.get('safetyLaps') || '1',
        tankCapacity: params.get('tankCapacity') || '',
        raceDurationMode: (params.get('raceDurationMode') as 'time' | 'laps') || 'time',
        timePerLap: params.get('timePerLap') || '',
        totalTimeRemaining: params.get('totalTimeRemaining') || '',
        raceLaps: params.get('raceLaps') || '',
        fuelUnit: (params.get('fuelUnit') as 'liters' | 'gallons') || 'liters',
        trackTemp: params.get('trackTemp') || '',
        airTemp: params.get('airTemp') || '',
        humidity: params.get('humidity') || '',
        tempUnit: (params.get('tempUnit') as 'celsius' | 'fahrenheit') || 'celsius',
    };
    
    setTrack(params.get('track') || TRACKS[0].name);
    setRaceDate(params.get('raceDate') || new Date().toISOString().split('T')[0]);
    setFuelPerLap(inputsFromUrl.fuelPerLap);
    setSafetyLaps(inputsFromUrl.safetyLaps);
    setTankCapacity(inputsFromUrl.tankCapacity);
    setRaceDurationMode(inputsFromUrl.raceDurationMode);
    setTimePerLap(inputsFromUrl.timePerLap);
    setTotalTimeRemaining(inputsFromUrl.totalTimeRemaining);
    setRaceLaps(inputsFromUrl.raceLaps);
    setFuelUnit(inputsFromUrl.fuelUnit);
    setTrackTemp(inputsFromUrl.trackTemp);
    setAirTemp(inputsFromUrl.airTemp);
    setHumidity(inputsFromUrl.humidity);
    setTempUnit(inputsFromUrl.tempUnit);

    runCalculation(inputsFromUrl);
    
    // Clear URL params after loading
    window.history.replaceState({}, document.title, window.location.pathname);

  }, [runCalculation]);


  useEffect(() => {
    setCopyButtonText(t.copyStrategyButton);
    setExportImageButtonText(t.exportImageButton);
    setSaveButtonText(t.saveSettingsButton);
    setLoadButtonText(t.loadSettingsButton);
  }, [language, t]);

  useEffect(() => {
    if (localStorage.getItem('iracingFuelAppSettings')) {
        setHasSavedSettings(true);
    }
  }, []);

  useEffect(() => {
    if (isModalOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
    return () => {
        document.body.style.overflow = 'auto';
    };
  }, [isModalOpen]);

  const groupedTracks = useMemo(() => {
    return TRACK_CATEGORIES.map(category => ({
      category,
      tracks: TRACKS.filter(t => t.category === category),
    }));
  }, []);

  const selectedTrackDetails = useMemo(() => {
    return TRACKS.find(t => t.name === track);
  }, [track]);

  
  const getStrategyText = (): string => {
      if (!result || !calculationInputs) return '';
      const unitLabel = calculationInputs.fuelUnit === 'liters' ? t.litersAbbr : t.gallonsAbbr;
      let strategyText = `iRacing Strategy for ${track} on ${raceDate}\n`;
      strategyText += `---------------------------------\n`;
      strategyText += `Total Fuel Needed: ${result.safeFuel.toFixed(2)} ${unitLabel}\n`;
      strategyText += `Base Fuel/Lap: ${parseFloat(calculationInputs.fuelPerLap).toFixed(2)} ${unitLabel} -> Adjusted: ${result.adjustedFuelPerLap.toFixed(3)} ${unitLabel}\n`;
      strategyText += `For Race Laps: ${result.lapsRemaining}\n`;
      strategyText += `Total Laps (incl. safety): ${result.finishLaps.toFixed(1)}\n`;
      strategyText += `Required Pit Stops: ${result.pitStops}\n`;
      if (result.pitStops > 0) {
          strategyText += `Optimal Pit Lap(s): ${result.optimalPitLaps.join(', ')}\n`;
          strategyText += `Fuel on Last Stop: ${result.fuelForLastStop.toFixed(2)} ${unitLabel}\n`;
          strategyText += `No-Stop Target: ${result.noStopTarget.toFixed(2)} ${unitLabel}/lap\n`;
      }
      return strategyText;
  }

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(getStrategyText());
    setCopyButtonText(t.copiedButton);
    setTimeout(() => {
        setCopyButtonText(t.copyStrategyButton);
    }, 2000);
  };
  
  const handleExportImage = useCallback(async () => {
    if (!resultsRef.current || typeof html2canvas === 'undefined' || isGeneratingImage) {
        return;
    }
    
    setIsGeneratingImage(true);
    const originalButtonText = t.exportImageButton;
    setExportImageButtonText('Generating...');

    try {
        const bgColor = theme === 'dark' ? '#0D1117' : '#FFFFFF';
        const canvas = await html2canvas(resultsRef.current, {
            useCORS: true,
            backgroundColor: bgColor,
            scale: window.devicePixelRatio * 1.5,
            onclone: (doc) => {
                const clonedEl = doc.querySelector('.animate-power-up');
                if (clonedEl) (clonedEl as HTMLElement).style.animation = 'none';
            }
        });

        const link = document.createElement('a');
        link.download = `iRacing_Strategy_${track.replace(/[\s\W]/g, '_')}_${raceDate}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        canvas.toBlob(async (blob) => {
            if (blob && navigator.clipboard?.write) {
                try {
                    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                    setExportImageButtonText(t.imageSaved);
                } catch (err) {
                    console.error('Clipboard write failed:', err);
                    setExportImageButtonText(t.downloadedOnly);
                }
            } else {
                setExportImageButtonText(t.downloadedOnly);
            }
            
            setTimeout(() => {
                setExportImageButtonText(originalButtonText);
                setIsGeneratingImage(false);
            }, 3000);
        }, 'image/png');

    } catch (error) {
        console.error('Error generating image:', error);
        alert('Could not generate image.');
        setExportImageButtonText(originalButtonText);
        setIsGeneratingImage(false);
    }
  }, [resultsRef, t, track, raceDate, isGeneratingImage, theme]);
  
  const handleSaveSettings = () => {
    const settings = {
        fuelPerLap,
        safetyLaps,
        tankCapacity,
        fuelUnit,
        tempUnit
    };
    localStorage.setItem('iracingFuelAppSettings', JSON.stringify(settings));
    setHasSavedSettings(true);
    setSaveButtonText(t.settingsSaved);
    setTimeout(() => setSaveButtonText(t.saveSettingsButton), 2000);
  };

  const handleLoadSettings = () => {
    const savedSettings = localStorage.getItem('iracingFuelAppSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        setFuelPerLap(settings.fuelPerLap || '');
        setSafetyLaps(settings.safetyLaps || '1');
        setTankCapacity(settings.tankCapacity || '');
        setFuelUnit(settings.fuelUnit || 'liters');
        setTempUnit(settings.tempUnit || 'celsius');
        setLoadButtonText(t.settingsLoaded);
        setTimeout(() => setLoadButtonText(t.loadSettingsButton), 2000);
    } else {
        alert(t.settingsLoadError);
    }
  };

  const handleReset = () => {
    setTrack(TRACKS[0].name);
    setRaceDate(new Date().toISOString().split('T')[0]);
    setFuelPerLap('');
    setSafetyLaps('1');
    setTimePerLap('');
    setTotalTimeRemaining('');
    setRaceLaps('');
    setTankCapacity('');
    setRaceDurationMode('time');
    setFuelUnit('liters');
    setResult(null);
    setCalculationInputs(null);
    setTrackTemp('');
    setAirTemp('');
    setHumidity('');
    setTempUnit('celsius');
  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation({
        fuelPerLap,
        safetyLaps,
        tankCapacity,
        raceDurationMode,
        timePerLap,
        totalTimeRemaining,
        raceLaps,
        fuelUnit,
        trackTemp,
        airTemp,
        humidity,
        tempUnit,
    });
  };

  const unitLabel = fuelUnit === 'liters' ? t.litersAbbr : t.gallonsAbbr;

  return (
    <div className="sci-fi-background text-slate-800 dark:text-slate-200 min-h-screen font-exo p-4 sm:p-6 md:p-8 flex flex-col items-center">
      <div className="relative z-10 w-full flex flex-col items-center">
        <header className="text-center mb-6 sm:mb-8 w-full max-w-4xl">
            <div className="flex justify-between items-center gap-4 sm:gap-0 mb-6">
                 <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    aria-label={t.instructionsButton}
                    className="bg-cyan-500/10 hover:bg-cyan-500/20 dark:bg-cyan-400/10 dark:hover:bg-cyan-400/20 border border-cyan-500/50 dark:border-cyan-400/50 text-cyan-600 dark:text-cyan-300 font-bold py-2 px-3 rounded-md transition duration-300 flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                    <InfoIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">{t.instructionsButton}</span>
                </button>
                <div className="flex items-center space-x-1 sm:space-x-2">
                    <button
                        onClick={handleThemeToggle}
                        className="bg-cyan-500/10 hover:bg-cyan-500/20 dark:bg-cyan-400/10 dark:hover:bg-cyan-400/20 text-cyan-600 dark:text-cyan-300 w-10 h-9 flex items-center justify-center rounded-md transition duration-300"
                        aria-label={t.toggleTheme}
                    >
                        {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
                    </button>
                    <div className="flex">
                      <button onClick={() => setLanguage('en')} className={`px-3 py-1 text-xs sm:text-sm rounded-l-md transition ${language === 'en' ? 'bg-cyan-500 text-white font-bold' : 'bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-300 hover:bg-cyan-500/20 dark:hover:bg-cyan-400/20'}`}>EN</button>
                      <button onClick={() => setLanguage('ka')} className={`px-3 py-1 text-xs sm:text-sm transition ${language === 'ka' ? 'bg-cyan-500 text-white font-bold' : 'bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-300 hover:bg-cyan-500/20 dark:hover:bg-cyan-400/20'}`}>GEO</button>
                      <button onClick={() => setLanguage('ru')} className={`px-3 py-1 text-xs sm:text-sm rounded-r-md transition ${language === 'ru' ? 'bg-cyan-500 text-white font-bold' : 'bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-300 hover:bg-cyan-500/20 dark:hover:bg-cyan-400/20'}`}>RU</button>
                    </div>
                </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-cyan-500 dark:text-cyan-400 tracking-wider font-orbitron title-glow">{t.title}</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">{t.subtitle}</p>
        </header>

        <main className="w-full max-w-4xl">
            <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-4 sm:p-6 md:p-8 rounded-xl hud-element card-glow shadow-lg dark:shadow-none">
            <form onSubmit={handleSubmit}>
                <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                      <label htmlFor="track" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                          <FlagIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                          {t.trackLabel}
                      </label>
                      <select
                      id="track"
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                      >
                      {groupedTracks.map(group => (
                          <optgroup key={group.category} label={group.category}>
                          {group.tracks.map(t => (
                              <option key={`${group.category}-${t.name}`} value={t.name}>{t.name}</option>
                          ))}
                          </optgroup>
                      ))}
                      </select>
                  </div>
                  <div>
                        <label htmlFor="raceDate" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            <CalendarIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                            {t.raceDateLabel}
                        </label>
                        <input
                            type="date"
                            id="raceDate"
                            value={raceDate}
                            onChange={(e) => setRaceDate(e.target.value)}
                            required
                            className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300 date-input"
                        />
                  </div>
                </div>
                {selectedTrackDetails && (selectedTrackDetails.length || selectedTrackDetails.country) && (
                    <div className="p-3 bg-slate-100 dark:bg-slate-800/50 rounded-md border border-slate-200 dark:border-cyan-400/20 text-sm animate-fade-in-fast">
                        <div className="flex flex-col sm:flex-row justify-between items-center text-slate-500 dark:text-slate-400 gap-2 sm:gap-4">
                            {selectedTrackDetails.country && (
                                <div className="flex items-center gap-2">
                                    <span role="img" aria-label="Country">🌍</span>
                                    <span>{selectedTrackDetails.country}</span>
                                </div>
                            )}
                            {selectedTrackDetails.length && (
                                <div className="flex items-center gap-2">
                                    <span role="img" aria-label="Track length">📏</span>
                                    <span>{selectedTrackDetails.length}</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                         <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            {t.fuelUnitLabel}
                        </label>
                        <div className="flex bg-slate-100 dark:bg-slate-900/80 rounded-md p-1 space-x-1 border border-slate-300 dark:border-cyan-400/30">
                            <button 
                                type="button" 
                                onClick={() => setFuelUnit('liters')}
                                className={`w-full text-center rounded-md py-2 transition-colors duration-200 text-sm font-semibold ${fuelUnit === 'liters' ? 'bg-cyan-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'}`}
                            >
                                {t.liters}
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setFuelUnit('gallons')}
                                className={`w-full text-center rounded-md py-2 transition-colors duration-200 text-sm font-semibold ${fuelUnit === 'gallons' ? 'bg-cyan-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'}`}
                            >
                                {t.gallons}
                            </button>
                        </div>
                    </div>
                     <div>
                        <label htmlFor="safetyLaps" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            <ShieldIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                            {t.safetyLapsLabel}
                        </label>
                        <input
                            type="number"
                            id="safetyLaps"
                            placeholder={t.safetyLapsPlaceholder}
                            value={safetyLaps}
                            onChange={(e) => setSafetyLaps(e.target.value)}
                            step="0.1"
                            required
                            className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                        <label htmlFor="fuelPerLap" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            <FuelIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                            {t.fuelPerLapLabel} ({unitLabel})
                            <Tooltip text={t.fuelPerLapTooltip} />
                        </label>
                        <input
                        type="number"
                        id="fuelPerLap"
                        placeholder={t.fuelPerLapPlaceholder}
                        value={fuelPerLap}
                        onChange={(e) => setFuelPerLap(e.target.value)}
                        step="0.01"
                        required
                        className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                        />
                    </div>
                     <div>
                        <label htmlFor="tankCapacity" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            <TankIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                            {t.tankCapacityLabel} ({unitLabel})
                        </label>
                        <input
                        type="number"
                        id="tankCapacity"
                        placeholder={t.tankCapacityPlaceholder}
                        value={tankCapacity}
                        onChange={(e) => setTankCapacity(e.target.value)}
                        step="0.1"
                        required
                        className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                        />
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-cyan-400/20 space-y-4 sm:space-y-6">
                    <div>
                        <label className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            {t.weatherConditionsTitle}
                            <Tooltip text={t.weatherConditionsTooltip} />
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                            <div className="col-span-2 md:col-span-1">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <ThermometerIcon className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                                    </div>
                                    <input type="number" placeholder={t.trackTempLabel} aria-label={t.trackTempLabel} value={trackTemp} onChange={(e) => setTrackTemp(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 pl-10 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300" />
                                </div>
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <ThermometerIcon className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                                    </div>
                                    <input type="number" placeholder={t.airTempLabel} aria-label={t.airTempLabel} value={airTemp} onChange={(e) => setAirTemp(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 pl-10 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300" />
                                </div>
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <WaterDropIcon className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                                    </div>
                                    <input type="number" placeholder={t.humidityLabel} aria-label={t.humidityLabel} value={humidity} onChange={(e) => setHumidity(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 pl-10 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300" />
                                </div>
                            </div>
                            <div className="flex bg-slate-100 dark:bg-slate-900/80 rounded-md p-1 space-x-1 border border-slate-300 dark:border-cyan-400/30 col-span-2 md:col-span-1">
                                <button type="button" onClick={() => setTempUnit('celsius')} className={`w-full text-center rounded py-2 transition-colors duration-200 text-xs font-semibold ${tempUnit === 'celsius' ? 'bg-cyan-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'}`}>{t.celsius}</button>
                                <button type="button" onClick={() => setTempUnit('fahrenheit')} className={`w-full text-center rounded py-2 transition-colors duration-200 text-xs font-semibold ${tempUnit === 'fahrenheit' ? 'bg-cyan-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'}`}>{t.fahrenheit}</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                        {t.raceDurationLabel}
                    </label>
                     <div className="flex bg-slate-100 dark:bg-slate-900/80 rounded-md p-1 space-x-1 border border-slate-300 dark:border-cyan-400/30">
                        <button 
                            type="button" 
                            onClick={() => setRaceDurationMode('time')}
                            className={`w-full text-center rounded-md py-2 transition-colors duration-200 text-sm font-semibold ${raceDurationMode === 'time' ? 'bg-cyan-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'}`}
                        >
                            {t.time}
                        </button>
                        <button 
                            type="button" 
                            onClick={() => setRaceDurationMode('laps')}
                            className={`w-full text-center rounded-md py-2 transition-colors duration-200 text-sm font-semibold ${raceDurationMode === 'laps' ? 'bg-cyan-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/70'}`}
                        >
                            {t.laps}
                        </button>
                    </div>
                </div>

                {raceDurationMode === 'time' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                            <label htmlFor="timePerLap" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                                <TimerIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                                {t.timePerLapLabel}
                            </label>
                            <input
                            type="text"
                            id="timePerLap"
                            placeholder={t.timePerLapPlaceholder}
                            value={timePerLap}
                            onChange={(e) => setTimePerLap(e.target.value)}
                            required
                            className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                            />
                        </div>
                        <div>
                            <label htmlFor="totalTimeRemaining" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                                <TimerIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                                {t.raceDurationByTimeLabel}
                            </label>
                            <input
                            type="text"
                            id="totalTimeRemaining"
                            placeholder={t.raceDurationByTimePlaceholder}
                            value={totalTimeRemaining}
                            onChange={(e) => setTotalTimeRemaining(e.target.value)}
                            required
                            className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                            />
                        </div>
                    </div>
                ) : (
                    <div>
                        <label htmlFor="raceLaps" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
                            <LapIcon className="w-5 h-5 mr-2 text-cyan-500/70 dark:text-cyan-400/70"/>
                            {t.raceLapsLabel}
                        </label>
                        <input
                            type="number"
                            id="raceLaps"
                            placeholder={t.raceLapsPlaceholder}
                            value={raceLaps}
                            onChange={(e) => setRaceLaps(e.target.value)}
                            required
                            className="w-full bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-cyan-400/30 rounded-md px-3 py-2.5 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-400 focus:border-cyan-500 dark:focus:border-cyan-400 transition duration-300"
                        />
                    </div>
                )}
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 mt-6">
                    <button type="button" onClick={handleSaveSettings} className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 border border-slate-300 dark:border-cyan-400/30 text-cyan-600 dark:text-cyan-300 font-semibold py-2.5 px-3 rounded-md transition duration-300 flex items-center justify-center gap-2 text-sm">
                        <SaveIcon className="w-5 h-5" /> <span className="truncate">{saveButtonText}</span>
                    </button>
                    <button type="button" onClick={handleLoadSettings} disabled={!hasSavedSettings} className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 border border-slate-300 dark:border-cyan-400/30 text-cyan-600 dark:text-cyan-300 font-semibold py-2.5 px-3 rounded-md transition duration-300 flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-100 dark:disabled:hover:bg-slate-800/80">
                        <LoadIcon className="w-5 h-5" /> <span className="truncate">{loadButtonText}</span>
                    </button>
                    <button type="button" onClick={handleReset} className="bg-slate-100 hover:bg-red-500/10 dark:bg-slate-800/80 dark:hover:bg-red-500/20 border border-red-500/30 text-red-500 dark:text-red-400 font-semibold py-2.5 px-3 rounded-md transition duration-300 flex items-center justify-center gap-2 text-sm">
                        <ResetIcon className="w-5 h-5" /> <span className="truncate">{t.resetButton}</span>
                    </button>
                </div>

                <div className="mt-4">
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3 px-6 rounded-md text-lg transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30 dark:shadow-[0_0_20px_rgba(0,229,255,0.5)] hover:shadow-xl hover:shadow-cyan-500/50 dark:hover:shadow-[0_0_35px_rgba(0,229,255,0.7)] font-orbitron"
                    >
                        <FuelIcon className="w-6 h-6" />
                        {t.calculateButton}
                    </button>
                </div>
            </form>
            </div>

            {result && calculationInputs && (
            <div ref={resultsRef} className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-5 sm:p-8 rounded-xl mt-8 animate-power-up space-y-6 hud-element card-glow shadow-lg dark:shadow-none">
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-center text-cyan-500 dark:text-cyan-400 mb-2 font-orbitron title-glow">{t.resultsTitle}</h2>
                </div>
                
                <div className="flex flex-col items-center justify-center p-4">
                    <p className="text-center text-slate-500 dark:text-slate-400 text-sm mb-4">{t.resultsSubtitle.replace('{track}', track)}</p>
                    <div className="relative flex items-center justify-center w-48 h-48 sm:w-56 sm:h-56">
                        <svg className="absolute w-full h-full" viewBox="0 0 100 100">
                            <circle className="text-slate-200 dark:text-slate-800" strokeWidth="4" stroke="currentColor" fill="transparent" r="48" cx="50" cy="50" />
                            <circle 
                                className="text-green-500/80 dark:text-green-400/80" 
                                strokeWidth="4" 
                                strokeDasharray="301.59" 
                                strokeDashoffset="0" 
                                strokeLinecap="round" 
                                stroke="currentColor" 
                                fill="transparent" 
                                r="48" 
                                cx="50" 
                                cy="50"
                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                            />
                        </svg>
                        <div className="text-center">
                             <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-semibold tracking-widest uppercase">{t.fuelToAdd.split('(')[0]}</p>
                            <p className="text-4xl sm:text-5xl font-extrabold text-green-500 dark:text-green-400 my-1 text-glow-success">
                              {result.safeFuel.toFixed(2)}
                            </p>
                            <p className="text-2xl text-slate-500 dark:text-slate-400 font-semibold">{unitLabel}</p>
                        </div>
                    </div>
                    <div className="text-center mt-4">
                        <p className="text-slate-500 dark:text-slate-400 mb-2 text-sm">
                            ({result.totalFuel.toFixed(2)} {t.forRace} + {(result.safeFuel - result.totalFuel).toFixed(2)} {t.spare})
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            {t.coversLaps.replace('{laps}', result.finishLaps.toFixed(1))}
                        </p>
                    </div>
                </div>

                <FuelGauge result={result} calculationInputs={calculationInputs} t={t} unitLabel={unitLabel} />

                <div className="pt-6 border-t border-slate-200 dark:border-cyan-400/20">
                    <h3 className="text-lg font-bold text-center text-cyan-500 dark:text-cyan-400 mb-4 flex items-center justify-center gap-2 font-orbitron title-glow">
                        <InfoIcon className="w-5 h-5" />
                        {t.calculationSummaryTitle}
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md"><div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400"><FuelIcon className="w-5 h-5" /><span className="text-slate-500 dark:text-slate-400">{t.fuelPerLapLabel}:</span></div><span className="font-bold text-slate-700 dark:text-slate-200">{calculationInputs.fuelPerLap} {unitLabel}/{t.laps.toLowerCase().slice(0, -1)}</span></li>
                        <li className="flex justify-between items-center bg-green-50 dark:bg-slate-700/60 p-3 rounded-md border-l-2 border-green-500 dark:border-green-400"><div className="flex items-center gap-3 text-green-600 dark:text-green-400"><WeatherIcon className="w-5 h-5" /><span className="text-slate-600 dark:text-slate-300 font-semibold">{t.adjustedFuelPerLapLabel}:</span></div><span className="font-bold text-green-600 dark:text-green-300 text-glow-success">{result.adjustedFuelPerLap.toFixed(3)} {unitLabel}/{t.laps.toLowerCase().slice(0, -1)}</span></li>
                        <li className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md"><div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400"><TankIcon className="w-5 h-5" /><span className="text-slate-500 dark:text-slate-400">{t.tankCapacityLabel}:</span></div><span className="font-bold text-slate-700 dark:text-slate-200">{calculationInputs.tankCapacity} {unitLabel}</span></li>
                        {calculationInputs.raceDurationMode === 'time' ? (
                            <>
                                <li className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md"><div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400"><TimerIcon className="w-5 h-5" /><span className="text-slate-500 dark:text-slate-400">{t.timePerLapLabel}:</span></div><span className="font-bold text-slate-700 dark:text-slate-200">{calculationInputs.timePerLap}</span></li>
                                <li className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md"><div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400"><TimerIcon className="w-5 h-5" /><span className="text-slate-500 dark:text-slate-400">{t.raceDurationByTimeLabel}:</span></div><span className="font-bold text-slate-700 dark:text-slate-200">{calculationInputs.totalTimeRemaining}</span></li>
                            </>
                        ) : (
                            <li className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md"><div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400"><LapIcon className="w-5 h-5" /><span className="text-slate-500 dark:text-slate-400">{t.raceLapsLabel}:</span></div><span className="font-bold text-slate-700 dark:text-slate-200">{calculationInputs.raceLaps} {t.laps}</span></li>
                        )}
                        <li className="flex justify-between items-center bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md"><div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400"><LapIcon className="w-5 h-5" /><span className="text-slate-500 dark:text-slate-400">{t.safetyLapsLabel}:</span></div><span className="font-bold text-slate-700 dark:text-slate-200">{calculationInputs.safetyLaps} {t.laps}</span></li>
                    </ul>
                </div>

                {result.pitStops > 0 && (
                  <>
                    <div className="pt-6 border-t border-slate-200 dark:border-cyan-400/20">
                        <h3 className="text-lg font-bold text-center text-cyan-500 dark:text-cyan-400 mb-4 flex items-center justify-center gap-2 font-orbitron title-glow"><PitStopIcon className="w-6 h-6" />{t.pitStrategyTitle}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg"><p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{t.pitStopsRequired}</p><p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{result.pitStops}</p></div>
                            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg"><p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{t.optimalPitLaps}</p><p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{result.optimalPitLaps.join(', ')}</p></div>
                            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg"><p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{t.fuelOnLastStop}</p><p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{result.fuelForLastStop.toFixed(2)} <span className="text-lg text-slate-500 dark:text-slate-400">{unitLabel}</span></p></div>
                        </div>
                    </div>
                     <div className="pt-6 border-t border-slate-200 dark:border-cyan-400/20">
                        <h3 className="text-lg font-bold text-center text-cyan-500 dark:text-cyan-400 mb-4 flex items-center justify-center gap-2 font-orbitron title-glow"><TargetIcon className="w-6 h-6"/>{t.alternativeStrategyTitle}</h3>
                        <p className="text-center text-slate-500 dark:text-slate-400" dangerouslySetInnerHTML={{ __html: t.noStopTarget.replace('{target}', `<span class="text-glow-alt">${result.noStopTarget.toFixed(2)}</span>`).replace('{unit}', unitLabel) }} />
                    </div>
                  </>
                )}

                 <div className="pt-6 border-t border-slate-200 dark:border-cyan-400/20">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={handleCopy} className="w-full bg-cyan-500/10 hover:bg-cyan-500/20 dark:bg-cyan-400/10 dark:hover:bg-cyan-400/20 border border-cyan-500/50 dark:border-cyan-400/50 text-cyan-600 dark:text-cyan-300 font-bold py-3 px-4 rounded-md transition duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" disabled={!result}>
                            {copyButtonText}
                        </button>
                        <button onClick={handleExportImage} className="w-full bg-cyan-500/10 hover:bg-cyan-500/20 dark:bg-cyan-400/10 dark:hover:bg-cyan-400/20 border border-cyan-500/50 dark:border-cyan-400/50 text-cyan-600 dark:text-cyan-300 font-bold py-3 px-4 rounded-md transition duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" disabled={!result || isGeneratingImage}>
                            <ImageIcon className="w-5 h-5" /> {exportImageButtonText}
                        </button>
                    </div>
                </div>

            </div>
            )}
        </main>
        <footer className="text-center mt-8 sm:mt-12 text-slate-500 dark:text-slate-400 text-sm space-y-1">
            <p>{t.footerText}</p>
            <p>
                {t.contactLabel} <a href={`mailto:${t.contactEmail}`} className="text-cyan-500 dark:text-cyan-400 hover:underline">{t.contactEmail}</a>
            </p>
        </footer>
      </div>
    </div>
  );
};

export default App;

const style = document.createElement('style');
style.innerHTML = `
@keyframes subtle-gradient-anim {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
body {
    background-color: #F1F5F9;
    transition: background-color 0.3s ease;
}
.dark body {
    background-color: #0D1117;
    background-image: linear-gradient(270deg, #0d1117, #101c2c, #0d1117);
    background-size: 200% 200%;
    animation: subtle-gradient-anim 30s ease infinite;
}
.sci-fi-background {
    background-image: linear-gradient(to bottom, rgba(241, 245, 249, 0.85), rgba(241, 245, 249, 1)), url('https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4-0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}
.dark .sci-fi-background {
    background-image: linear-gradient(to bottom, rgba(13, 17, 23, 0.85), rgba(13, 17, 23, 1)), url('https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4-0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D');
}
.dark .title-glow {
    text-shadow: 0 0 8px rgba(0, 229, 255, 0.7), 0 0 12px rgba(0, 229, 255, 0.5);
}
.dark .text-glow-success {
    text-shadow: 0 0 12px rgba(72, 187, 120, 0.9), 0 0 20px rgba(72, 187, 120, 0.6);
}
.dark .text-glow-alt {
    color: #F87171; /* A contrasting red/orange for the target */
    font-weight: bold;
    text-shadow: 0 0 8px rgba(248, 113, 113, 0.8), 0 0 12px rgba(248, 113, 113, 0.6);
}
.dark .card-glow {
    box-shadow: 0 0 20px rgba(0, 229, 255, 0.1), 0 0 40px rgba(0, 229, 255, 0.05), inset 0 0 15px rgba(0, 229, 255, 0.05);
}

.dark .hud-element {
    position: relative;
    border: 1px solid rgba(0, 229, 255, 0.2);
}
.dark .hud-element::before, .dark .hud-element::after {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-color: #00e5ff;
    transition: all 0.3s ease;
}
.dark .hud-element::before {
    top: -2px;
    left: -2px;
    border-top: 2px solid;
    border-left: 2px solid;
    border-radius: 4px 0 0 0;
}
.dark .hud-element::after {
    bottom: -2px;
    right: -2px;
    border-bottom: 2px solid;
    border-right: 2px solid;
    border-radius: 0 0 4px 0;
}

select:focus, input:focus {
    outline: none;
}
input[type="number"]::-webkit-inner-spin-button, 
input[type="number"]::-webkit-outer-spin-button { 
  -webkit-appearance: none; 
  margin: 0; 
}
input[type="number"] {
  -moz-appearance: textfield;
}

.date-input::-webkit-calendar-picker-indicator {
    filter: invert(0.5) sepia(1) saturate(5) hue-rotate(150deg);
    cursor: pointer;
}
.dark .date-input::-webkit-calendar-picker-indicator {
    filter: invert(0.8) sepia(1) saturate(5) hue-rotate(150deg);
}

/* Custom styles for the range slider */
.range-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  background: #0ea5e9;
  cursor: pointer;
  border-radius: 50%;
  border: 3px solid #f1f5f9;
  box-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
}
.dark .range-slider::-webkit-slider-thumb {
  background: #00e5ff;
  border: 3px solid #0D1117;
  box-shadow: 0 0 10px rgba(0, 229, 255, 0.8);
}

.range-slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #0ea5e9;
  cursor: pointer;
  border-radius: 50%;
  border: 3px solid #f1f5f9;
  box-shadow: 0 0 10px rgba(14, 165, 233, 0.5);
}
.dark .range-slider::-moz-range-thumb {
  background: #00e5ff;
  border: 3px solid #0D1117;
  box-shadow: 0 0 10px rgba(0, 229, 255, 0.8);
}


@keyframes power-up {
    0% { transform: scale(0.95); opacity: 0; }
    50% { transform: scale(1.02); opacity: 0.8; }
    100% { transform: scale(1); opacity: 1; }
}
.animate-power-up {
    animation: power-up 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
@keyframes fade-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.6s ease-out forwards;
}
@keyframes fade-in-fast {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-fade-in-fast {
  animation: fade-in-fast 0.3s ease-out forwards;
}
`;
document.head.appendChild(style);
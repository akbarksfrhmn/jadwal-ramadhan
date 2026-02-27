"use client";

import { useState, useEffect, useRef } from "react";

export default function AdzanReminder({ scheduleData }) {
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    const [nextPrayer, setNextPrayer] = useState(null);
    const [currentTime, setCurrentTime] = useState("");
    const audioRef = useRef(null);
    const lastPlayedRef = useRef("");

    const adzanUrl = "https://download.quranicaudio.com/adhan/makkah.mp3";
    const imsakBeepUrl = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";

    const enableAudio = () => {
        setIsAudioEnabled(true);
        if (audioRef.current) {
            audioRef.current.src = imsakBeepUrl;
            audioRef.current.volume = 0;
            audioRef.current.play().then(() => {
                audioRef.current.pause();
                audioRef.current.volume = 1;
            }).catch(e => console.log("Audio unlock failed", e));
        }
    };

    const playAudio = (type) => {
        if (!isAudioEnabled || !audioRef.current) return;
        if (type === "Imsak") {
            audioRef.current.src = imsakBeepUrl;
        } else {
            audioRef.current.src = adzanUrl;
        }
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
    };

    useEffect(() => {
        if (!scheduleData || scheduleData.length === 0) return;

        const todayGregorian = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
        const todaySchedule = scheduleData.find(day => day.date.gregorian.date === todayGregorian);
        const timingsToWatch = todaySchedule ? todaySchedule.timings : scheduleData[0].timings;

        const timer = setInterval(() => {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const timeStr = `${hours}:${minutes}`;
            setCurrentTime(timeStr);

            const prayersToCheck = ['Imsak', 'Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
            let upcoming = null;

            for (const prayer of prayersToCheck) {
                const prayerTimeRaw = timingsToWatch[prayer];
                const prayerTimeStr = prayerTimeRaw ? prayerTimeRaw.replace(/ \([A-Z]+\)/, "") : "";

                if (prayerTimeStr === timeStr && lastPlayedRef.current !== `${prayer}-${timeStr}`) {
                    lastPlayedRef.current = `${prayer}-${timeStr}`;
                    playAudio(prayer);
                }

                if (prayerTimeStr > timeStr && !upcoming) {
                    upcoming = { name: prayer === 'Fajr' ? 'Subuh' : prayer, time: prayerTimeStr };
                }
            }
            setNextPrayer(upcoming);
        }, 1000);

        return () => clearInterval(timer);
    }, [scheduleData, isAudioEnabled]);

    if (!scheduleData || scheduleData.length === 0) return null;

    return (
        <div className={`mt-10 mb-6 p-6 sm:p-8 rounded-[2rem] border relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 transition-all duration-500 shadow-2xl ${isAudioEnabled
                ? "bg-gradient-to-br from-accent/10 to-transparent border-accent/30 shadow-accent/10"
                : "glass-card border-white/5"
            }`}>

            {/* Decorative pulse background if active */}
            {isAudioEnabled && (
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
            )}

            <div className="flex items-center gap-5 z-10 w-full sm:w-auto">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-inner transition-colors duration-500 ${isAudioEnabled ? "bg-accent text-white shadow-accent/50" : "bg-slate-800/50 dark:bg-slate-800 text-slate-400 border border-white/5"
                    }`}>
                    {isAudioEnabled ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 animate-pulse text-white">
                            <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 11-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z" />
                            <path d="M15.932 7.757a.75.75 0 011.061 0 5.25 5.25 0 010 7.424.75.75 0 11-1.06-1.06 3.75 3.75 0 000-5.303.75.75 0 010-1.061z" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                            <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM17.78 9.22a.75.75 0 10-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 001.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 101.06-1.06L20.56 12l1.72-1.72a.75.75 0 10-1.06-1.06l-1.72 1.72-1.72-1.72z" />
                        </svg>
                    )}
                </div>
                <div className="flex-1">
                    <h3 className={`text-xl font-bold tracking-tight ${isAudioEnabled ? "text-accent drop-shadow-sm" : "text-foreground"}`}>
                        Pengingat Adzan
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full ${isAudioEnabled ? "bg-accent animate-pulse" : "bg-slate-500"}`}></div>
                        <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400">
                            {nextPrayer ? (
                                <span>Jadwal berikutnya: <strong className="text-foreground">{nextPrayer.name}</strong> pada <strong className="text-foreground">{nextPrayer.time}</strong></span>
                            ) : (
                                'Menunggu jadwal berikutnya...'
                            )}
                        </p>
                    </div>
                </div>
            </div>

            <div className="z-10 w-full sm:w-auto">
                {!isAudioEnabled ? (
                    <button
                        onClick={enableAudio}
                        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-accent to-accent-light text-white font-bold shadow-lg shadow-accent/30 hover:shadow-accent/50 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                    >
                        Aktifkan Suara
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-1">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM6.75 9.25a.75.75 0 000 1.5h4.59l-2.1 1.95a.75.75 0 001.02 1.1l3.5-3.25a.75.75 0 000-1.1l-3.5-3.25a.75.75 0 10-1.02 1.1l2.1 1.95H6.75z" clipRule="evenodd" />
                        </svg>
                    </button>
                ) : (
                    <div className="w-full sm:w-auto px-6 py-3 rounded-xl bg-background/50 border border-accent/20 backdrop-blur-md text-accent font-bold flex items-center justify-center gap-3">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                        </span>
                        Memantau Jadwal...
                    </div>
                )}
            </div>
            <audio ref={audioRef} preload="auto" />
        </div>
    );
}

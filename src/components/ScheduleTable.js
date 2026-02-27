export default function ScheduleTable({ data, isLoading, city }) {
    if (isLoading) {
        return (
            <div className="mt-8 p-12 rounded-3xl glass-card border border-white/5 shadow-2xl flex flex-col items-center justify-center min-h-[400px]">
                <div className="relative flex justify-center items-center w-20 h-20 mb-6">
                    <div className="absolute inset-0 rounded-full border-t-4 border-accent animate-spin opacity-70"></div>
                    <div className="absolute inset-2 rounded-full border-r-4 border-accent-light animate-spin animation-delay-200 opacity-50"></div>
                    <div className="absolute inset-4 rounded-full border-b-4 border-gold animate-spin animation-delay-400 opacity-90"></div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-semibold text-lg animate-pulse">
                    Menyiapkan jadwal Imsakiyah untuk <strong className="text-foreground">{city}</strong>...
                </p>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="mt-8 p-12 rounded-3xl glass-card border border-rose-500/20 shadow-2xl flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-20 h-20 rounded-full bg-rose-500/10 flex items-center justify-center mb-6 text-rose-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                </div>
                <p className="text-slate-500 dark:text-slate-300 font-medium text-center text-lg max-w-md">
                    Gagal memuat jadwal. <br />Silakan periksa nama kota atau koneksi internet Anda.
                </p>
            </div>
        );
    }

    const todayDateStr = new Date().toLocaleDateString("en-GB").replace(/\//g, '-');

    return (
        <div className="mt-4 pb-20">
            <div className="flex items-end justify-between mb-6 px-2">
                <div>
                    <h3 className="text-2xl font-black tracking-tight text-foreground">Jadwal<span className="text-gradient mx-2">Lengkap</span></h3>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">Metode: Kementerian Agama RI</p>
                </div>
            </div>

            <div className="hidden lg:grid grid-cols-8 gap-4 px-6 py-4 mb-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest sticky top-20 z-40 glass-adaptive rounded-2xl shadow-sm">
                <div className="col-span-2">Tanggal / Hari</div>
                <div className="text-center text-accent">Imsak</div>
                <div className="text-center border-b-2 border-slate-300 dark:border-slate-700 pb-1">Subuh</div>
                <div className="text-center">Dzuhur</div>
                <div className="text-center border-b-2 border-slate-300 dark:border-slate-700 pb-1">Ashar</div>
                <div className="text-center text-gold border-b-2 border-gold pb-1">Maghrib</div>
                <div className="text-center">Isya</div>
            </div>

            <div className="flex flex-col gap-3">
                {data.map((item, index) => {
                    const hijriDay = item.date.hijri.day;
                    const gregorianDate = item.date.gregorian.date;
                    const isToday = gregorianDate === todayDateStr;

                    const formatTime = (timeStr) => timeStr.replace(/ \([A-Z]+\)/, "");

                    return (
                        <div
                            key={index}
                            className={`group px-5 py-4 lg:p-6 rounded-2xl lg:grid lg:grid-cols-8 lg:gap-4 items-center transition-all duration-300 ${isToday
                                    ? "bg-accent/10 border-2 border-accent/50 shadow-lg shadow-accent/20 scale-[1.02] transform z-10"
                                    : "glass-card border border-white/5 hover:-translate-y-1 hover:shadow-xl hover:bg-white/5"
                                }`}
                        >
                            <div className="lg:col-span-2 flex justify-between lg:block mb-4 lg:mb-0 border-b border-slate-200 dark:border-white/5 lg:border-0 pb-3 lg:pb-0">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-inner ${isToday ? "bg-accent text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                                        }`}>
                                        {hijriDay}
                                    </div>
                                    <div>
                                        <p className={`font-bold ${isToday ? "text-accent drop-shadow-sm" : "text-foreground"}`}>Ramadhan</p>
                                        <p className="text-xs text-slate-500 font-medium">{gregorianDate}</p>
                                    </div>
                                </div>
                                {isToday && <span className="lg:hidden px-3 py-1 rounded-full bg-accent text-white text-xs font-bold">HARI INI</span>}
                            </div>

                            {/* Mobile Grid Layout vs Desktop Grid Layout */}
                            <div className="grid grid-cols-3 lg:grid-cols-6 gap-y-4 lg:col-span-6">
                                <div className="flex flex-col lg:items-center">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider lg:hidden mb-1">Imsak</span>
                                    <span className={`text-lg sm:text-xl font-black ${isToday ? "text-accent" : "text-accent-light"}`}>{formatTime(item.timings.Imsak)}</span>
                                </div>
                                <div className="flex flex-col lg:items-center">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider lg:hidden mb-1">Subuh</span>
                                    <span className="text-lg sm:text-xl font-bold text-foreground">{formatTime(item.timings.Fajr)}</span>
                                </div>
                                <div className="flex flex-col lg:items-center">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider lg:hidden mb-1">Dzuhur</span>
                                    <span className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300">{formatTime(item.timings.Dhuhr)}</span>
                                </div>
                                <div className="flex flex-col lg:items-center mt-2 lg:mt-0 border-t border-slate-100 dark:border-white/5 lg:border-0 pt-2 lg:pt-0">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider lg:hidden mb-1">Ashar</span>
                                    <span className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300">{formatTime(item.timings.Asr)}</span>
                                </div>
                                <div className="flex flex-col lg:items-center mt-2 lg:mt-0 border-t border-slate-100 dark:border-white/5 lg:border-0 pt-2 lg:pt-0">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider lg:hidden mb-1">Maghrib</span>
                                    <span className={`text-lg sm:text-xl font-black ${isToday ? "text-gold drop-shadow-md" : "text-gold-light"}`}>{formatTime(item.timings.Maghrib)}</span>
                                </div>
                                <div className="flex flex-col lg:items-center mt-2 lg:mt-0 border-t border-slate-100 dark:border-white/5 lg:border-0 pt-2 lg:pt-0">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider lg:hidden mb-1">Isya</span>
                                    <span className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300">{formatTime(item.timings.Isha)}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

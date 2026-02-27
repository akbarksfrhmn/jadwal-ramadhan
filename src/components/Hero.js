import React from 'react';

export default function Hero({ city, onCityClick }) {
    const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <section className="relative w-full pt-16 pb-12 sm:pt-24 sm:pb-20 flex flex-col items-center justify-center text-center px-4 overflow-hidden">

            {/* Decorative Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

            <div className="animate-float">
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter mb-6 leading-tight">
                    Jadwal Sholat & Imsakiyah <br className="hidden sm:block" />
                    <span className="text-gradient-gold drop-shadow-lg">Bulan Suci Ramadhan</span>
                </h2>
            </div>

            <p className="text-slate-600 dark:text-slate-300 max-w-2xl text-lg sm:text-xl md:text-2xl mb-12 font-medium">
                Pantau jadwal puasa, imsak, dan sholat tarawih dengan akurasi tinggi.
                Mutiara keberkahan di setiap detiknya.
            </p>

            {/* Modern City Selector Card */}
            <div className="relative group perspective-1000">
                <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent-light rounded-3xl blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                <button
                    onClick={onCityClick}
                    className="relative glass-card hover:-translate-y-1 transition-transform duration-300 rounded-2xl px-8 py-5 flex items-center gap-6 group border border-white/10 shadow-2xl"
                >
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner border border-accent/20">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-accent">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                    </div>
                    <div className="text-left">
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-1">Lokasi Anda</p>
                        <p className="text-2xl font-black text-foreground drop-shadow-sm">{city || "Pilih Kota..."}</p>
                    </div>
                    <div className="ml-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-slate-400 group-hover:text-accent transition-colors">
                            <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                        </svg>
                    </div>
                </button>
            </div>

            <div className="mt-8 px-6 py-2 rounded-full bg-slate-900/5 dark:bg-white/5 backdrop-blur-sm border border-slate-900/10 dark:border-white/10 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-sm">
                {today}
            </div>
        </section>
    );
}

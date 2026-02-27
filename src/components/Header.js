import React from 'react';

export default function Header() {
    return (
        <div className="pt-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <header className="z-50 w-full glass-adaptive rounded-full px-6 py-3 flex items-center justify-between shadow-xl">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-accent-light flex items-center justify-center shadow-lg shadow-accent/40 animate-float">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white drop-shadow-md">
                            <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h1 className="text-xl font-extrabold tracking-tight text-foreground">
                        Imsakiyah<span className="text-gradient">Tracker</span>
                    </h1>
                </div>
                <nav className="flex items-center gap-4">
                    <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-accent/10 to-accent-light/10 text-accent text-sm font-bold border border-accent/20 shadow-inner">
                        Ramadhan 1447 H
                    </div>
                </nav>
            </header>
        </div>
    );
}


import React from 'react';
import EquationSolver from './components/EquationSolver';

const App: React.FC = () => {
    return (
        <main className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col items-center justify-center p-4 font-sans">
            <div className="w-full max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                        Kalkulator Sistem Persamaan Linear
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                        Selesaikan persamaan 3 & 4 variabel dengan mudah.
                    </p>
                </header>
                <EquationSolver />
            </div>
            <footer className="text-center mt-12 text-gray-500 dark:text-gray-400">
                <p>&copy; {new Date().getFullYear()} Dibuat dengan presisi. Hak Cipta Dilindungi.</p>
            </footer>
        </main>
    );
};

export default App;

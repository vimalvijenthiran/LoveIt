import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-rose-50/80 backdrop-blur-md border-b border-rose-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center text-white">
                            <Heart size={18} fill="currentColor" />
                        </div>
                        <span className="text-2xl font-bold text-rose-950 tracking-tight">Loveit</span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-rose-900 hover:text-rose-600 font-medium transition-colors">Home</Link>
                        <Link to="/about" className="text-rose-900 hover:text-rose-600 font-medium transition-colors">How It Works</Link>
                        <Link to="/search" className="text-rose-900 hover:text-rose-600 font-medium transition-colors">Top Stores</Link>
                        <Link to="/search" className="text-rose-900 hover:text-rose-600 font-medium transition-colors">Gift Ideas</Link>
                    </div>

                    {/* Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link to="/login" className="text-rose-900 hover:text-rose-600 font-medium">Log in</Link>
                        <Link to="/search" className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-sm hover:shadow-md">
                            Get Started
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-rose-900 p-2"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-rose-100 absolute w-full left-0 top-16 shadow-lg z-40 animate-in slide-in-from-top-2">
                    <div className="px-4 py-4 space-y-4 flex flex-col">
                        <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-rose-900 font-medium text-lg py-2">Home</Link>
                        <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-rose-900 font-medium text-lg py-2">How It Works</Link>
                        <Link to="/search" onClick={() => setIsMenuOpen(false)} className="text-rose-900 font-medium text-lg py-2">Top Stores</Link>
                        <Link to="/search" onClick={() => setIsMenuOpen(false)} className="text-rose-900 font-medium text-lg py-2">Gift Ideas</Link>
                        <div className="pt-4 border-t border-rose-100 flex flex-col gap-3">
                            <Link to="/login" className="text-center text-rose-900 font-medium py-2 rounded-lg hover:bg-rose-50">Log in</Link>
                            <Link to="/search" className="text-center bg-rose-500 text-white font-medium py-3 rounded-xl shadow-md">Get Started</Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

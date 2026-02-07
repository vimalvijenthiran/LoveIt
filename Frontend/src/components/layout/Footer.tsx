
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-rose-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-rose-600 font-bold text-2xl">
                            <Heart className="fill-rose-600" />
                            <span>Loveit</span>
                        </div>
                        <p className="text-rose-950/70 text-sm leading-relaxed max-w-xs">
                            Discover the perfect Valentine's gift in Sri Lanka with the power of AI.
                        </p>
                    </div>

                    {/* Links - Platform */}
                    <div>
                        <h4 className="font-semibold text-rose-950 mb-4 text-sm tracking-wider uppercase">Platform</h4>
                        <ul className="space-y-3 text-sm text-rose-950/70">
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Search AI</Link></li>
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Price Compare</Link></li>
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Store Directory</Link></li>
                        </ul>
                    </div>

                    {/* Links - Company */}
                    <div>
                        <h4 className="font-semibold text-rose-950 mb-4 text-sm tracking-wider uppercase">Company</h4>
                        <ul className="space-y-3 text-sm text-rose-950/70">
                            <li><Link to="/about" className="hover:text-rose-600 transition-colors">About Us</Link></li>
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Partners</Link></li>
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Links - Support */}
                    <div>
                        <h4 className="font-semibold text-rose-950 mb-4 text-sm tracking-wider uppercase">Support</h4>
                        <ul className="space-y-3 text-sm text-rose-950/70">
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Contact Us</Link></li>
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/search" className="hover:text-rose-600 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-rose-50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-rose-950/40">
                    <p>© {new Date().getFullYear()} Loveit AI. Proudly Made in Sri Lanka.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

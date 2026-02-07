
import { Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 bg-gradient-to-b from-rose-50 via-white to-white">

            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-rose-200/30 rounded-full blur-3xl opacity-60" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-rose-300/20 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-rose-100 border border-rose-200 rounded-full px-4 py-1.5 mb-8"
                >
                    <Sparkles size={14} className="text-rose-600" />
                    <span className="text-rose-700 text-xs font-semibold uppercase tracking-wider">
                        Sri Lanka's #1 Gift Concierge
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-rose-950 mb-6"
                >
                    Find the Perfect <br />
                    <span className="text-rose-600 bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-rose-500">
                        Valentine Gift
                    </span> in Sri Lanka
                </motion.h1>

                {/* Subhead */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-xl text-rose-950/60 mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    AI-powered discovery and real-time price comparison across Kapruka, Lassana, and top local retailers.
                </motion.p>

                {/* Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="relative max-w-2xl mx-auto mb-12 group"
                >
                    <div className="absolute inset-0 bg-rose-200 rounded-full blur opacity-20 group-hover:opacity-30 transition-opacity" />
                    <div className="relative flex items-center bg-white border border-rose-100 rounded-full p-2 shadow-lg shadow-rose-100/50">
                        <Search className="ml-4 text-rose-300 w-6 h-6" />
                        <input
                            type="text"
                            placeholder="Ask Loveit: Best gift under LKR 5,000 for her 💖"
                            className="flex-1 px-4 py-3 bg-transparent outline-none text-rose-950 placeholder:text-rose-300/80"
                        />
                        <button className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                            <span>Ask LoveIt AI</span>
                            <Sparkles size={16} />
                        </button>
                    </div>
                </motion.div>

                {/* Categories / Tags */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-3"
                >
                    {['Preserved Roses', 'Luxury Jewelry', 'Spa Dates', 'Chocolates'].map((tag) => (
                        <span key={tag} className="px-4 py-2 bg-white border border-rose-100 rounded-full text-sm text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors shadow-sm">
                            {tag}
                        </span>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;

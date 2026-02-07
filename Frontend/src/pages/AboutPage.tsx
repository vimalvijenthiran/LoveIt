
import { Search, ShieldCheck } from 'lucide-react';
import Layout from '../components/layout/Layout';

const AboutPage = () => {
    return (
        <Layout>
            <div className="bg-white min-h-screen">

                {/* Hero */}
                <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 text-center bg-rose-50/30">
                    <span className="inline-block px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-xs font-bold tracking-wider mb-6 uppercase">
                        Crafted with Love in Sri Lanka
                    </span>
                    <h1 className="text-5xl md:text-6xl font-bold text-rose-950 mb-8 max-w-4xl mx-auto">
                        About <span className="text-rose-600">Loveit</span>
                    </h1>
                    <p className="text-xl text-rose-950/70 max-w-3xl mx-auto leading-relaxed">
                        We're on a mission to bring romance back into gift-giving. Sri Lanka's first AI-powered Valentine's concierge, designed to make your journey effortless.
                    </p>
                </section>

                {/* Mission Cards */}
                <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 relative z-10">
                        <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-rose-50 flex flex-col items-start gap-4 h-full">
                            <div className="bg-rose-100 p-4 rounded-full">
                                <Search className="text-rose-600 w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-rose-950">Stress-Free Discovery</h3>
                            <p className="text-rose-950/60 leading-relaxed">
                                No more endless scrolling. We use advanced AI to curate the perfect gifts from top-tier Sri Lankan retailers, matched specifically to your partner's personality.
                            </p>
                        </div>
                        <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-xl transition-shadow border border-rose-50 flex flex-col items-start gap-4 h-full">
                            <div className="bg-rose-100 p-4 rounded-full">
                                <ShieldCheck className="text-rose-600 w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-rose-950">Price Transparency</h3>
                            <p className="text-rose-950/60 leading-relaxed">
                                We compare prices across multiple merchants in real-time, ensuring you get the best deal for the gift you love without any hidden markups.
                            </p>
                        </div>
                    </div>

                    {/* How It Works */}
                    <div className="bg-rose-50 rounded-3xl p-12 lg:p-20 relative overflow-hidden">
                        <div className="relative z-10 max-w-5xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-rose-950 text-center mb-16">How it Works</h2>

                            <div className="space-y-12">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="flex-shrink-0 w-16 h-16 bg-rose-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">1</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-rose-950 mb-2">AI-Powered Discovery</h3>
                                        <p className="text-rose-950/60 leading-relaxed">Tell our AI about your partner's likes, dislikes, and your budget. We'll generate a personalized list of high-quality gift recommendations available in Sri Lanka.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="flex-shrink-0 w-16 h-16 bg-rose-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">2</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-rose-950 mb-2">Compare & Choose</h3>
                                        <p className="text-rose-950/60 leading-relaxed">Browse through detailed descriptions and live price comparisons from different vendors. We show you who has it in stock and where the best price is.</p>
                                    </div>
                                </div>
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="flex-shrink-0 w-16 h-16 bg-rose-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">3</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-rose-950 mb-2">Secure Purchase</h3>
                                        <p className="text-rose-950/60 leading-relaxed">Once you've found the perfect gift, we redirect you directly to the official retailer's website to complete your purchase securely.</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="mt-20 border border-dashed border-rose-200 rounded-2xl p-8 bg-rose-50/50 text-center">
                        <div className="flex items-center justify-center gap-2 text-rose-600 font-bold mb-4 uppercase text-sm tracking-wider">
                            <ShieldCheck size={16} /> Disclaimer
                        </div>
                        <p className="text-xs text-rose-950/50 max-w-3xl mx-auto leading-relaxed">
                            Loveit is an AI-powered discovery and price-comparison platform. We do not sell products directly nor do we handle logistics or shipping. All transactions occur on external merchant websites. While we strive for 100% accuracy, prices and availability are subject to change by the respective retailers without prior notice.
                        </p>
                    </div>

                </section>

                {/* CTA */}
                <section className="py-24 text-center bg-white">
                    <h2 className="text-4xl md:text-5xl font-bold text-rose-950 mb-8">Ready to find something special?</h2>
                    <button className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 text-lg">
                        Start Discovering Now
                    </button>
                    <p className="mt-8 text-xs text-rose-300">Join over 10,000 lovers across Sri Lanka using Loveit this year.</p>
                </section>

            </div>
        </Layout>
    );
};

export default AboutPage;

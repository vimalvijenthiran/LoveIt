
import { useState } from 'react';
import { Heart, Share2, Sparkles, TrendingDown, Clock, CheckCircle } from 'lucide-react';
import Layout from '../components/layout/Layout';
import PriceComparison from '../components/product/PriceComparison';

const ProductPage = () => {
    const [selectedImage, setSelectedImage] = useState(0);
    const images = [
        'https://images.unsplash.com/photo-1549417229-aa67d3263c09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1481391319762-47dff72954d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1526758097130-bab247274fdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ];

    return (
        <Layout>
            <div className="bg-white min-h-screen pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

                    {/* Breadcrumbs (Optional) */}
                    <div className="text-sm text-rose-950/40 mb-8 flex items-center gap-2">
                        <span>Home</span> / <span>Gift Ideas</span> / <span className="text-rose-900 font-medium">Artisanal Chocolates</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                        {/* Left: Gallery */}
                        <div className="space-y-6">
                            <div className="aspect-square bg-rose-50 rounded-3xl overflow-hidden shadow-sm relative group">
                                <img
                                    src={images[selectedImage]}
                                    alt="Product"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
                                    <Sparkles size={12} />
                                    AI CHOICE
                                </div>
                                <button className="absolute top-4 right-4 bg-white/80 p-3 rounded-full text-rose-400 hover:text-rose-600 hover:bg-white transition-colors shadow-sm">
                                    <Heart size={20} />
                                </button>
                            </div>
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-rose-500 shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                    >
                                        <img src={img} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>

                            {/* Social Proof */}
                            <div className="flex items-center gap-3 text-sm text-rose-950/60 p-4 bg-rose-50/50 rounded-xl">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full bg-rose-200 border-2 border-white" />
                                    ))}
                                </div>
                                <span className="font-medium text-rose-900">24 people loved this today</span>
                            </div>
                        </div>

                        {/* Right: Details */}
                        <div>
                            <div className="mb-8">
                                <span className="text-rose-500 font-bold tracking-wider text-xs uppercase mb-2 block">Premium Collection</span>
                                <h1 className="text-3xl md:text-4xl font-bold text-rose-950 mb-4 leading-tight">
                                    Artisanal Sri Lankan Dark Chocolate Set
                                </h1>
                                <div className="flex items-end gap-4 mb-6">
                                    <span className="text-4xl font-bold text-rose-600">Rs. 4,500</span>
                                    <span className="text-lg text-rose-950/40 line-through mb-1">Rs. 5,200</span>
                                    <span className="px-2 py-1 bg-rose-100 text-rose-600 text-xs font-bold rounded mb-2">15% OFF</span>
                                </div>

                                {/* AI Insight Box */}
                                <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100 mb-8 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200/20 rounded-full blur-2xl -mr-10 -mt-10" />
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-3">
                                            <Sparkles className="text-rose-500" size={18} />
                                            <h3 className="font-bold text-rose-900 text-sm">Why this is a great gift</h3>
                                        </div>
                                        <p className="text-rose-950/70 text-sm leading-relaxed italic">
                                            "AI Insight: This artisanal chocolate set pairs perfectly with her love for local flavors and premium packaging. It features a curated selection of low-sugar dark chocolates sourced sustainably from Matale cocoa farms, offering a sophisticated taste profile for true connoisseurs."
                                        </p>
                                        <button className="mt-4 text-xs font-bold text-rose-600 flex items-center gap-1 hover:text-rose-800 transition-colors">
                                            View Full AI Analysis <Clock size={12} />
                                        </button>
                                    </div>
                                </div>

                                {/* Comparison Component */}
                                <div className="mb-8">
                                    <PriceComparison />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-4">
                                    <button className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-200 transition-all hover:scale-[1.02] active:scale-[0.98]">
                                        Buy Now
                                    </button>
                                    <button className="px-6 py-4 border border-rose-200 rounded-xl text-rose-600 hover:bg-rose-50 font-bold transition-colors">
                                        <Share2 size={20} />
                                    </button>
                                </div>

                            </div>

                            {/* Features Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-rose-100">
                                <div className="flex items-center gap-3 p-4 bg-rose-50/30 rounded-xl">
                                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                                        <TrendingDown size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-rose-950/50 uppercase font-bold tracking-wider">Price Status</p>
                                        <p className="font-bold text-rose-900 text-sm">Lowest in 30 days</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-4 bg-rose-50/30 rounded-xl">
                                    <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                                        <CheckCircle size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-rose-950/50 uppercase font-bold tracking-wider">Verify</p>
                                        <p className="font-bold text-rose-900 text-sm">Merchant Verified</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-4 bg-rose-50/30 rounded-xl">
                                    <div className="bg-purple-100 p-2 rounded-full text-purple-600">
                                        <Clock size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-rose-950/50 uppercase font-bold tracking-wider">Delivery</p>
                                        <p className="font-bold text-rose-900 text-sm">Same day available</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ProductPage;

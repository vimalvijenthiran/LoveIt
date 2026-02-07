

import Layout from '../components/layout/Layout';
import ProductCard from '../components/search/ProductCard';
import { Filter, ChevronDown } from 'lucide-react';
import AIChatPanel from '../components/search/AIChatPanel';

const SearchPage = () => {
    return (
        <Layout>
            <div className="flex bg-rose-50/20 min-h-screen">

                {/* Desktop Filters Sidebar */}
                <aside className="hidden lg:block w-72 bg-white border-r border-rose-100 p-6 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto z-30">
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-rose-950 text-lg">Filters</h3>
                            <button className="text-rose-500 text-sm hover:underline font-medium">Clear All</button>
                        </div>

                        {/* Price Range */}
                        <div className="mb-8">
                            <h4 className="font-semibold text-sm text-rose-900 mb-4">Price Range (LKR)</h4>
                            <div className="h-1 bg-rose-100 rounded-full mb-6 relative mx-2">
                                <div className="absolute left-1/4 right-1/4 h-full bg-rose-500 rounded-full"></div>
                                <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-rose-500 shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
                                <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-rose-500 shadow-md cursor-pointer hover:scale-110 transition-transform"></div>
                            </div>
                            <div className="flex justify-between text-xs text-rose-950/60 font-medium">
                                <span>LKR 1,000</span>
                                <span>LKR 50,000</span>
                            </div>
                        </div>

                        {/* Merchants */}
                        <div className="mb-8">
                            <h4 className="font-semibold text-sm text-rose-900 mb-3">Merchants</h4>
                            <div className="space-y-3">
                                {['Kapruka', 'Wishque', 'Lassana Flora', 'Glomark'].map((m) => (
                                    <label key={m} className="flex items-center gap-3 cursor-pointer group">
                                        <div className="w-5 h-5 rounded border border-rose-950/20 flex items-center justify-center group-hover:border-rose-500 transition-colors bg-white">
                                            {m === 'Kapruka' && <div className="w-3 h-3 bg-rose-500 rounded-[2px]" />}
                                        </div>
                                        <span className="text-sm text-rose-950/80 group-hover:text-rose-600 transition-colors">{m}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Categories */}
                        <div className="mb-8">
                            <h4 className="font-semibold text-sm text-rose-900 mb-3">Category</h4>
                            <div className="space-y-1">
                                {['Fresh Flowers', 'Cakes & Treats', 'Jewelry', 'Perfumes'].map((c) => (
                                    <label key={c} className="flex items-center gap-3 cursor-pointer group hover:bg-rose-50 p-2 rounded-lg -ml-2 transition-colors">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${c === 'Fresh Flowers' ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-400 group-hover:bg-rose-200'}`}>
                                            {/* Icon placeholder */}
                                            <span className="text-xs">✿</span>
                                        </div>
                                        <span className={`text-sm group-hover:text-rose-600 transition-colors font-medium ${c === 'Fresh Flowers' ? 'text-rose-600 font-bold' : 'text-rose-950/70'}`}>{c}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <div>
                            <h1 className="text-2xl lg:text-3xl font-bold text-rose-950">128 Results for "Red Roses"</h1>
                            <p className="text-sm text-rose-950/60 mt-1">Find the best prices across top Sri Lankan stores.</p>
                        </div>

                        <div className="flex gap-3 w-full sm:w-auto">
                            <button className="lg:hidden p-2.5 bg-white border border-rose-200 rounded-xl text-rose-600 shadow-sm flex-1 sm:flex-none justify-center flex">
                                <Filter size={20} />
                            </button>
                            <div className="relative group flex-1 sm:flex-none">
                                <button className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-2.5 bg-white border border-rose-200 rounded-xl text-sm font-medium text-rose-900 hover:border-rose-300 transition-colors shadow-sm">
                                    <span>Sort by: Relevance</span>
                                    <ChevronDown size={16} className="text-rose-400" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <ProductCard
                                key={i}
                                image={`https://images.unsplash.com/photo-1597826368522-9f4588b928d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`}
                                title={i % 2 === 0 ? "Premium Red Rose Bouquet - 24 Long Stem" : "Midnight Romance - Rose & Chocolate Bundle"}
                                price={i % 2 === 0 ? "4,500" : "8,950"}
                                oldPrice={i % 2 === 0 ? "5,200" : undefined}
                                merchant={i % 2 === 0 ? "Kapruka" : "Wishque"}
                                url="#"
                            />
                        ))}
                    </div>

                </main>

                {/* Chat Panel - Fixed Right */}
                <aside className="hidden 2xl:block w-96 border-l border-rose-100 bg-white h-[calc(100vh-64px)] sticky top-16 z-20 shrink-0">
                    <AIChatPanel />
                </aside>

            </div>

            {/* Mobile Chat Button (Overlay Trigger) - Optional */}
            <div className="fixed bottom-6 right-6 z-40 2xl:hidden">
                <button className="bg-rose-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    <span className="text-2xl">🤖</span>
                </button>
            </div>

        </Layout>
    );
};

export default SearchPage;

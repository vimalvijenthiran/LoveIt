
import { ArrowRight } from 'lucide-react';

const categories = [
    {
        name: 'Fresh Flowers',
        sub: 'Hand-picked local bouquets',
        price: 'FROM LKR 4,500',
        image: 'https://images.unsplash.com/photo-1597826368522-9f4588b928d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        badge: 'COMPARE 5 STORES',
        bg: 'from-rose-50 to-pink-100/50'
    },
    {
        name: 'Chocolates',
        sub: 'Artisanal local & imported',
        price: 'FROM LKR 1,200',
        image: 'https://images.unsplash.com/photo-1534067783941-51c922ed319e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        badge: 'BEST PRICE',
        bg: 'from-orange-50 to-amber-100/50'
    },
    {
        name: 'Jewelry',
        sub: 'Timeless pieces for her',
        price: 'NEW COLLECTION',
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb053bbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        badge: 'TOP RATED',
        bg: 'from-yellow-50 to-orange-50/50'
    },
    {
        name: 'Experiences',
        sub: 'Unforgettable local dates',
        price: 'DINNER DEALS',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        badge: 'AI RECOMMENDED',
        bg: 'from-emerald-50 to-teal-50/50'
    }
];

const Categories = () => {
    return (
        <section className="py-24 bg-rose-50/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-rose-950 mb-2">Discover by Category</h2>
                        <p className="text-rose-950/60 text-lg">Curated selection from 15+ top Sri Lankan brands.</p>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-rose-600 font-medium hover:text-rose-700 transition-colors border border-rose-200 px-6 py-2 rounded-full hover:bg-rose-50">
                        View All
                        <ArrowRight size={16} />
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat, idx) => (
                        <div
                            key={idx}
                            className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.bg} p-6 h-[400px] flex flex-col justify-end transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer card-hover-effect`}
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0 z-0">
                                <img
                                    src={cat.image}
                                    alt={cat.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                            </div>

                            {/* Badge */}
                            <div className="absolute top-4 left-4 z-10">
                                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-rose-900 tracking-wider shadow-sm">
                                    {cat.badge}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="relative z-10 text-white transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                                <h3 className="text-2xl font-bold mb-1">{cat.name}</h3>
                                <p className="text-white/80 text-sm mb-4">{cat.sub}</p>

                                <div className="flex items-center justify-between border-t border-white/20 pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-xs font-bold tracking-wider">{cat.price}</span>
                                    <ArrowRight size={16} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile View All Button */}
                <div className="mt-8 md:hidden text-center">
                    <button className="w-full flex justify-center items-center gap-2 text-rose-600 font-medium hover:text-rose-700 transition-colors border border-rose-200 px-6 py-3 rounded-full hover:bg-rose-50">
                        View All Categories
                        <ArrowRight size={16} />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Categories;

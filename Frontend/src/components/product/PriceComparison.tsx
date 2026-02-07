
import { ExternalLink } from 'lucide-react';

const stores = [
    {
        name: 'Kapruka',
        price: 'Rs. 4,500',
        status: 'In Stock',
        color: 'text-green-600',
        logo: 'KW'
    },
    {
        name: 'WishQue',
        price: 'Rs. 4,650',
        status: 'In Stock',
        color: 'text-green-600',
        logo: 'WQ'
    },
    {
        name: 'Lassana Flora',
        price: 'Rs. 4,800',
        status: 'Low Stock',
        color: 'text-orange-500',
        logo: 'LZ'
    }
];

const PriceComparison = () => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-rose-100">
            <h3 className="font-bold text-rose-950 text-sm tracking-wider uppercase mb-6">Price Comparison</h3>

            <div className="space-y-4">
                {stores.map((store, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-rose-50 hover:border-rose-200 hover:bg-rose-50/30 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-xs font-bold text-rose-500">
                                {store.logo}
                            </div>
                            <div>
                                <h4 className="font-bold text-rose-950 text-sm">{store.name}</h4>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${store.status === 'In Stock' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                                    <span className={`text-xs font-medium ${store.color}`}>{store.status}</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-right">
                            <div className="font-bold text-rose-900 text-lg">{store.price}</div>
                            <button className="text-xs font-semibold text-rose-500 hover:text-rose-700 flex items-center justify-end gap-1 mt-1">
                                Go to Store <ExternalLink size={10} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-6 py-3 bg-rose-50 text-rose-600 font-bold rounded-xl text-sm hover:bg-rose-100 transition-colors">
                Compare with more stores
            </button>
        </div>
    );
};

export default PriceComparison;

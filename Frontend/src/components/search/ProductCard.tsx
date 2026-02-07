
import { Heart, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    image: string;
    title: string;
    price: string;
    oldPrice?: string;
    merchant: string;
    rating?: number;
    url?: string;
}

const ProductCard = ({ image, title, price, oldPrice, merchant, url }: ProductCardProps) => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-rose-50 group flex flex-col h-full">
            <Link to="/product/1" className="relative h-64 overflow-hidden block">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay Merchant Badge */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-rose-900 shadow-sm border border-rose-100 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    {merchant}
                </div>

                {/* Favorite Button */}
                <div
                    className="absolute top-3 right-3 bg-white/80 p-2 rounded-full text-rose-300 hover:text-rose-500 hover:bg-white transition-colors shadow-sm z-10 cursor-pointer"
                    onClick={(e) => {
                        e.preventDefault();
                        // Add to wishlist logic here
                    }}
                >
                    <Heart size={18} fill="currentColor" />
                </div>
            </Link>

            <div className="p-5 flex flex-col flex-1">
                <Link to="/product/1" className="font-bold text-rose-950 text-lg mb-2 line-clamp-2 leading-tight min-h-[3.5rem] hover:text-rose-600 transition-colors">
                    {title}
                </Link>

                <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl font-bold text-rose-600">LKR {price}</span>
                    {oldPrice && (
                        <span className="text-sm text-rose-300 line-through">LKR {oldPrice}</span>
                    )}
                </div>

                <div className="mt-auto">
                    <a
                        href={url || '#'}
                        className="w-full flex justify-center items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-medium py-3 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <ExternalLink size={16} />
                        Compare Prices
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;

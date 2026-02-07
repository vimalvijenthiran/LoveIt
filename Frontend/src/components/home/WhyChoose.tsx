
import { Sparkles, BarChart2, MapPin, ShieldCheck, Truck } from 'lucide-react';

const features = [
    {
        icon: <Sparkles className="w-8 h-8 text-rose-500" />,
        title: "Smart Discovery",
        desc: "AI analyzes preferences to find the perfect match."
    },
    {
        icon: <BarChart2 className="w-8 h-8 text-rose-500" />,
        title: "Price Check",
        desc: "We scan top sites in Sri Lanka for best deals."
    },
    {
        icon: <MapPin className="w-8 h-8 text-rose-500" />,
        title: "Local Stores",
        desc: "Direct links to Kapruka, Lassana, & more."
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-rose-500" />,
        title: "Trusted Selection",
        desc: "Only high-rated vendors and quality gifts."
    }
];

const WhyChoose = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Left Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-rose-50 hover:shadow-xl transition-shadow flex flex-col justify-center items-center text-center group h-64"
                        >
                            <div className="bg-rose-50 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-bold text-rose-950 mb-2">{feature.title}</h3>
                            <p className="text-rose-950/60 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                    {/* Decorative Circle */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-50/50 rounded-full blur-3xl -z-10" />
                </div>

                {/* Right Text */}
                <div className="text-left">
                    <h2 className="text-4xl md:text-5xl font-bold text-rose-950 mb-6 leading-tight">
                        Why Choose Loveit?
                    </h2>
                    <p className="text-lg text-rose-950/70 mb-10 leading-relaxed">
                        Shopping for Valentine's Day in Sri Lanka can be overwhelming with dozens of stores and inconsistent pricing. Loveit AI simplifies your search by bringing everything into one premium interface.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-rose-100 p-2 rounded-full mt-1">
                                <Sparkles size={20} className="text-rose-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-rose-900 text-lg">AI-Powered Matches</h4>
                                <p className="text-rose-950/60">Our machine learning model understands the "vibe" of your gift request.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-rose-100 p-2 rounded-full mt-1">
                                <BarChart2 size={20} className="text-rose-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-rose-900 text-lg">Real-time Price Tracking</h4>
                                <p className="text-rose-950/60">Never overpay. We track price drops across local Sri Lankan marketplaces.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-rose-100 p-2 rounded-full mt-1">
                                <Truck size={20} className="text-rose-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-rose-900 text-lg">Delivery Deadlines</h4>
                                <p className="text-rose-950/60">Know exactly which store can deliver on time for Feb 14th.</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyChoose;

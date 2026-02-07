
const Newsletter = () => {
    return (
        <section className="bg-rose-600 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute -top-32 -left-32 w-96 h-96 bg-rose-500 rounded-full opacity-50 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-rose-700/30 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Get Gift Recommendations Weekly</h2>
                <p className="text-lg md:text-xl text-rose-100 mb-10 max-w-2xl mx-auto">
                    Join 10,000+ Sri Lankans finding the perfect gifts with Loveit.
                </p>

                <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-2xl backdrop-blur-sm border border-white/20">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 bg-white rounded-xl px-6 py-4 text-rose-950 placeholder:text-rose-950/40 outline-none focus:ring-2 focus:ring-white/50 transition-all font-medium"
                    />
                    <button className="bg-rose-950 hover:bg-rose-900 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 whitespace-nowrap">
                        Subscribe
                    </button>
                </form>

                <p className="mt-6 text-xs text-rose-200/60 font-medium tracking-wide">
                    We promise not to spam. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
};

export default Newsletter;

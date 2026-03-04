import { motion } from 'framer-motion';
import { childhoodAlbum } from '../constants/content';
import { Camera } from 'lucide-react';

export const ChildhoodAlbum = () => {
    return (
        <section className="relative z-10 max-w-5xl mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center justify-center p-4 bg-white/60 rounded-full mb-6 shadow-sm border border-pink-100"
                >
                    <Camera size={32} className="text-pink-500" />
                </motion.div>
                <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                    Çocukluk Anıları 📸
                </h2>
                <div className="w-24 h-1 bg-pink-300 mx-auto mt-4 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {childhoodAlbum.map((photo, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="group relative bg-white/70 backdrop-blur-md p-4 pb-6 rounded-2xl shadow-xl hover:shadow-pink-200/50 transition-all duration-300 border border-white/50 cursor-pointer"
                    >
                        <div className="aspect-square w-full mb-4 rounded-xl overflow-hidden bg-pink-50">
                            <img
                                src={photo.image}
                                alt={photo.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=400&h=400';
                                }}
                            />
                        </div>
                        <div className="text-center px-2">
                            <h3 className="text-xl font-bold text-purple-900 mb-1">{photo.title}</h3>
                            <p className="text-purple-600 font-medium text-sm">{photo.description}</p>
                        </div>

                        {/* Polaroid style pin tape */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-white/40 shadow-sm backdrop-blur-sm -rotate-2 mix-blend-overlay"></div>
                    </motion.div>
                ))}
            </div>

            <p className="text-center mt-12 text-purple-500/80 font-medium italic">
                "O tatlı yanaklarını ısırmak isterdim..."
            </p>
        </section>
    );
};

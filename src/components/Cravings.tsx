import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cravings } from '../constants/content';
import { Sparkles } from 'lucide-react';

export const Cravings = () => {
    const [craving, setCraving] = useState<string | null>(null);

    const handleClick = () => {
        let randomCraving;
        do {
            randomCraving = cravings[Math.floor(Math.random() * cravings.length)];
        } while (randomCraving === craving && cravings.length > 1);

        setCraving(randomCraving);
    };

    return (
        <section className="relative z-10 max-w-xl mx-auto px-4 py-24 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-purple-600 mb-8 drop-shadow-md">
                Canım ne çekti biliyor musun aşkım?
            </h2>

            <motion.button
                onClick={handleClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/80 hover:bg-white text-pink-500 font-bold text-xl rounded-full shadow-[0_4px_20px_rgba(236,72,153,0.3)] transition-all flex items-center justify-center gap-3 mx-auto"
            >
                <Sparkles size={24} className="text-yellow-400" />
                Söyle bakalım
            </motion.button>

            <div className="mt-12 h-32 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {craving && (
                        <motion.div
                            key={craving}
                            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.8, rotate: 2 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="bg-gradient-to-br from-pink-100 to-rose-200 p-8 rounded-3xl w-full shadow-lg border-2 border-white relative overflow-hidden group"
                        >
                            <motion.div
                                className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                            />
                            <p className="text-2xl text-pink-900 font-bold relative z-10">
                                {craving}
                            </p>

                            {/* Floating decorative heart */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="absolute -top-4 -right-4 text-4xl"
                            >
                                ✨
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

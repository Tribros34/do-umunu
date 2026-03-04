import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loveReasons } from '../constants/content';
import { Heart } from 'lucide-react';

export const LoveReasons = () => {
    const [reason, setReason] = useState<string | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    // Gentle color rotation logic
    const colors = [
        'from-pink-400 to-rose-400',
        'from-purple-400 to-pink-400',
        'from-rose-400 to-orange-300',
        'from-fuchsia-400 to-pink-500'
    ];
    const [colorIndex, setColorIndex] = useState(0);

    const handleClick = () => {
        if (isAnimating) return;
        setIsAnimating(true);

        // Pick random reason different from current
        let randomReason;
        do {
            randomReason = loveReasons[Math.floor(Math.random() * loveReasons.length)];
        } while (randomReason === reason && loveReasons.length > 1);

        setColorIndex((prev) => (prev + 1) % colors.length);
        setReason(randomReason);

        setTimeout(() => setIsAnimating(false), 600);
    };

    return (
        <section className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-4 py-20">
            <motion.button
                onClick={handleClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-full text-white font-bold text-xl md:text-2xl shadow-xl hover:shadow-pink-400/50 transition-all duration-300 bg-gradient-to-r ${colors[colorIndex]} flex items-center gap-3`}
            >
                <Heart className={isAnimating ? "animate-ping" : ""} fill="currentColor" />
                Bana bir neden söyle
                <Heart className={isAnimating ? "animate-ping" : ""} fill="currentColor" />
            </motion.button>

            <div className="mt-16 min-h-[120px] max-w-2xl px-6 flex items-center justify-center text-center">
                <AnimatePresence mode="wait">
                    {reason && (
                        <motion.p
                            key={reason}
                            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                            transition={{ duration: 0.6 }}
                            className="text-2xl md:text-3xl text-purple-900 font-bold leading-relaxed bg-white/40 backdrop-blur-md p-6 rounded-3xl"
                        >
                            "{reason}"
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

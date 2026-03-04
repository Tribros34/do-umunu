import { motion } from 'framer-motion';

export const Hero = () => {
    return (
        <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center overflow-hidden">
            {/* Background glowing orb effect purely for the hero */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[500px] max-h-[500px] bg-pink-400/20 rounded-full blur-[80px] -z-10"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="relative"
            >
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 drop-shadow-[0_2px_20px_rgba(236,72,153,0.4)] tracking-tight mb-6">
                    İyi ki doğdun
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">sevgilim 💗</span>
                </h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                className="mt-4 px-8 py-3 bg-white/40 backdrop-blur-md rounded-full border border-white/60 shadow-[0_8px_32px_rgba(236,72,153,0.15)]"
            >
                <p className="text-lg md:text-2xl text-purple-900 font-semibold tracking-wide">
                    Senin için küçük bir dijital sürpriz hazırladım. ✨
                </p>
            </motion.div>

            <motion.div
                className="absolute bottom-12 text-pink-500"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 1 }}
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="p-4 bg-white/50 backdrop-blur-sm rounded-full shadow-lg border border-pink-100"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </motion.div>
            </motion.div>
        </section>
    );
};

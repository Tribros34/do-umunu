import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { useState, useRef } from 'react';

export const SurpriseVideo = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const toggleVideo = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section className="relative z-10 max-w-4xl mx-auto px-4 py-24 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-8 drop-shadow-sm">
                Ve sonnn olaraaaaak
            </h2>
            <p className="text-purple-700 text-lg md:text-xl font-medium mb-12">
                Tabiki Fırat Amca'yı unutmadım :)
            </p>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-pink-100 max-w-2xl aspect-video group"
            >
                <video
                    ref={videoRef}
                    src="/surprise_video.mp4"
                    className="w-full h-full object-cover"
                    onEnded={() => setIsPlaying(false)}
                    playsInline
                />

                {/* Custom Play Button Overlay */}
                {!isPlaying && (
                    <div
                        className="absolute inset-0 bg-pink-500/20 backdrop-blur-sm flex items-center justify-center cursor-pointer transition-all duration-300 group-hover:bg-pink-500/10"
                        onClick={toggleVideo}
                    >
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center text-pink-500 shadow-xl"
                        >
                            <PlayCircle size={48} className="ml-1" />
                        </motion.div>
                    </div>
                )}

                {/* Click to pause when playing */}
                {isPlaying && (
                    <div
                        className="absolute inset-0 cursor-pointer"
                        onClick={toggleVideo}
                    />
                )}
            </motion.div>
        </section>
    );
};

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';

export const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (audioRef.current) {
            // Tarayıcı otomatik oynatmaya izin veriyorsa müziği başlat
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise
                    .then(() => setIsPlaying(true))
                    .catch(() => {
                        // Tarayıcı otomatik oynatmayı (kullanıcı etkileşimi olmadığı için) engelledi
                        console.log("Tarayıcı otomatik oynatmayı engelledi. Kullanıcı butona basmalı.");
                        setIsPlaying(false);
                    });
            }
        }
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
            {/* Hidden Audio Element */}
            {/* Assuming the developer will place a music.mp3 file inside the public folder. */}
            {/* If the file is not there, it just won't play anything but UI will react. */}
            <audio ref={audioRef} src="/music.mp3" loop autoPlay />

            {/* Sound Waves Animation */}
            {isPlaying && (
                <div className="flex items-end gap-1 h-8">
                    {[1, 2, 3, 4].map((i) => (
                        <motion.div
                            key={i}
                            className="w-1.5 bg-pink-400 rounded-t-full"
                            initial={{ height: "4px" }}
                            animate={{ height: ["4px", "24px", "8px", "32px", "4px"] }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                delay: i * 0.15,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className="relative group p-4 bg-white/70 backdrop-blur-md hover:bg-pink-100 rounded-full shadow-[0_4px_16px_rgba(244,114,182,0.3)] transition-all flex items-center justify-center text-pink-500 border border-pink-200"
            >
                {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} />}

                {/* Subtle glow effect behind button when playing */}
                {isPlaying && (
                    <motion.div
                        className="absolute inset-0 rounded-full bg-pink-400/30 blur-md pointer-events-none"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    />
                )}
            </motion.button>
        </div>
    );
};

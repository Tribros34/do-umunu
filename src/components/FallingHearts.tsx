import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export const FallingHearts = () => {
    const [hearts, setHearts] = useState<{ id: number; left: number; duration: number; size: number; delay: number }[]>([]);

    useEffect(() => {
        // Generate static hearts on mount for performance
        const newHearts = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            duration: Math.random() * 8 + 8, // 8-16s
            size: Math.random() * 16 + 8,   // 8-24px
            delay: Math.random() * 10,
        }));
        setHearts(newHearts);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute top-[-10%] text-pink-300 opacity-60"
                    initial={{ y: -50, x: `${heart.left}vw`, rotate: 0 }}
                    animate={{
                        y: '110vh',
                        x: [`${heart.left}vw`, `${heart.left - 5}vw`, `${heart.left + 5}vw`, `${heart.left}vw`],
                        rotate: 360,
                    }}
                    transition={{
                        duration: heart.duration,
                        delay: heart.delay,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                >
                    <Heart size={heart.size} fill="currentColor" />
                </motion.div>
            ))}
        </div>
    );
};

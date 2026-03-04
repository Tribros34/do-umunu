import { motion } from 'framer-motion';
import { timelineItems } from '../constants/content';

export const Timeline = () => {
    return (
        <section className="relative z-10 max-w-4xl mx-auto px-6 py-24">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                    Zaman Tüneli
                </h2>
                <div className="w-24 h-1 bg-pink-300 mx-auto mt-4 rounded-full" />
            </div>

            <div className="relative border-l-4 border-pink-200 ml-4 md:ml-auto md:mx-auto md:w-full space-y-12">
                {timelineItems.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 30 }}
                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`relative flex items-center justify-between w-full md:w-[96%] ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                            } flex-col ml-6 md:ml-0`}
                    >
                        {/* Dot */}
                        <div className="absolute w-6 h-6 bg-pink-400 rounded-full left-[-31px] md:left-1/2 md:transform md:-translate-x-1/2 shadow-[0_0_10px_rgba(244,114,182,0.6)] border-4 border-white" />

                        {/* Date Content - Left side aligned in desktop */}
                        <div className={`w-full md:w-[45%] ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} mb-4 md:mb-0`}>
                            <span className="text-pink-600 font-bold text-lg md:text-xl tracking-wide bg-white/50 backdrop-blur-sm px-4 py-1 rounded-full border border-pink-100 shadow-sm inline-block">
                                {item.date}
                            </span>
                        </div>

                        {/* Card Content - Right side aligned in desktop */}
                        <div className={`w-full md:w-[45%] bg-white/70 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-xl hover:shadow-pink-200/50 transition-shadow duration-300 border border-white/50 ${index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                            <div className="aspect-[3/4] w-full mb-6 rounded-xl overflow-hidden shadow-sm bg-pink-50/50">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                />
                            </div>
                            <h3 className="text-2xl font-bold text-purple-900 mb-2">{item.title}</h3>
                            <p className="text-purple-700 leading-relaxed font-medium">
                                {item.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

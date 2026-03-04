import { FallingHearts } from './components/FallingHearts';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { ChildhoodAlbum } from './components/ChildhoodAlbum';
import { LoveReasons } from './components/LoveReasons';
import { Cravings } from './components/Cravings';
import { SurpriseVideo } from './components/SurpriseVideo';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="relative min-h-screen w-full font-sans antialiased text-purple-900 selection:bg-pink-300 selection:text-white">
      {/* Background and static overlays */}
      <FallingHearts />

      {/* Fixed UI Components */}
      <MusicPlayer />

      {/* Main Content Flow */}
      <main className="relative z-10 flex flex-col gap-24 md:gap-32 pb-32">
        <Hero />

        <div className="w-full max-w-6xl mx-auto space-y-24 md:space-y-40">
          <Timeline />
          <ChildhoodAlbum />
          <LoveReasons />
          <Cravings />
          <SurpriseVideo />
        </div>
      </main>

      {/* Footer / Final Touch */}
      <footer className="relative z-10 py-16 text-center mt-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="inline-block"
        >
          <p className="text-3xl md:text-5xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 drop-shadow-sm">
            İyi ki varsın.
          </p>
          <div className="mt-4 flex justify-center gap-2 text-pink-400">
            <span>✨</span>
            <span>🤍</span>
            <span>✨</span>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}

export default App;

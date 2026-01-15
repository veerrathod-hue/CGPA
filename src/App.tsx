import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2, Info, Sparkles } from 'lucide-react';

// Hooks
import { useCalculator } from './hooks/useCalculator';

// Data
import { COURSES_BY_SEM } from './data/scheme_r2025';

// Components - Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SideNav from './components/layout/SideNav';
import CustomCursor from './components/layout/CustomCursor';
// Components - Landing
import Hero from './components/landing/Hero';
import AboutSection from './components/landing/AboutSection';
import FAQ from './components/landing/FAQ';
import Resources from './components/landing/Resources';

// Components - Calculator Parts
import ThemedSelect from './components/ThemedSelect';
import CourseCard from './components/CourseCard';
import CelebrationBurst from './components/CelebrationBurst';
import ResultsPage from './components/calculator/ResultsPage';

type View = 'landing' | 'calculator' | 'results';

function App() {
  const [view, setView] = useState<View>('landing');
  const [celebrationType, setCelebrationType] = useState<'success' | 'encouraging' | 'none'>('none');
  const calc = useCalculator();

  const navSound = 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3';
  const transitionSound = 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3';
  const finalizeSound = 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3';

  // State-locked Audio Cache for Zero Latency
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  const playBufferedSound = (url: string, volume = 0.4) => {
    try {
      if (!audioRefs.current[url]) {
        audioRefs.current[url] = new Audio(url);
        audioRefs.current[url].preload = 'auto';
      }
      const audio = audioRefs.current[url];
      audio.currentTime = 0;
      audio.volume = volume;
      audio.play().catch(() => { });
    } catch (e) {
      console.warn("Audio buffer play failed", e);
    }
  };

  // Global Button Click Sound
  useEffect(() => {
    // Warm up the cache
    [navSound, transitionSound, finalizeSound].forEach(url => {
      audioRefs.current[url] = new Audio(url);
      audioRefs.current[url].preload = 'auto';
    });

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const button = target.closest('button');
      if (button) {
        const btnText = button.innerText.toLowerCase();
        // Standard buttons get the tactile nav sound
        if (!btnText.includes('finalize')) {
          playBufferedSound(navSound, 0.4);
        }
      }
    };

    window.addEventListener('mousedown', handleGlobalClick, true);
    return () => window.removeEventListener('mousedown', handleGlobalClick, true);
  }, []);

  const activeCourses = COURSES_BY_SEM[calc.activeSemester] || [];
  const currentCourse = activeCourses[calc.currentCourseIndex];

  // Calculate current sem SGPA live
  const currentSemSGPA = calc.trendData.find(d => d.label === `S${calc.activeSemester}`)?.value || 0;

  const handleFinalize = () => {
    if (!calc.isSemesterComplete) {
      alert("Please enter marks for all courses before finalizing.");
      return;
    }

    playBufferedSound(finalizeSound, 0.5);
    setCelebrationType(currentSemSGPA >= 7.5 ? 'success' : 'encouraging');

    setTimeout(() => {
      playBufferedSound(transitionSound, 0.3);
      setCelebrationType('none');
      setView('results');
    }, 3000);
  };

  const handleSemesterSwitch = (sem: number) => {
    playBufferedSound(navSound, 0.2);
    calc.setActiveSemester(sem);
    setCelebrationType('none');
  };

  const getMotivation = () => {
    if (calc.overallCGPA === 0) return "Ready to blueprint your 4-year success story?";
    if (calc.overallCGPA >= 9.5) return "God Tier academics. The industry is waiting for you.";
    if (calc.overallCGPA >= 9) return "Elite performance. Top 5% status achieved.";
    return "Every semester is a fresh start. Use the wizard to plan your degree.";
  };

  // Keyboard navigation for better UX
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (view === 'calculator') {
        if (e.key === 'ArrowRight') calc.nextCourse();
        if (e.key === 'ArrowLeft') calc.prevCourse();
        if (e.key === 'Enter' && calc.isSemesterComplete) setView('results');
      }
      if (view === 'landing' && e.key === 'Enter') setView('calculator');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view, calc]);

  const semOptions = [1, 2, 3, 4, 5, 6, 7, 8].map(s => ({ label: `Semester ${s}`, value: s }));

  return (
    <div className="min-h-screen bg-background text-navy selection:bg-sage/50">
      <CustomCursor />
      <Navbar
        view={view}
        onLogoClick={() => {
          setView('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLaunchClick={() => setView('calculator')}
      />

      <CelebrationBurst active={celebrationType !== 'none'} type={celebrationType} />

      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.main
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-6 md:px-12 max-w-7xl mx-auto"
          >
            <SideNav />
            <Hero
              cgpa={calc.overallCGPA}
              motivation={getMotivation()}
              onStartClick={() => setView('calculator')}
            />
            <FAQ />
            <Resources />
            <AboutSection />
            <Footer />
          </motion.main>
        )}

        {view === 'calculator' && (
          <motion.main
            key="calculator"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pt-24 pb-20 px-6 md:px-12 min-h-screen flex flex-col"
          >
            <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-10 items-start max-w-7xl mx-auto w-full">

              {/* Wizard Section */}
              <div className="flex-1 max-w-2xl mx-auto lg:mx-0 w-full lg:pt-10">
                <div className="bg-white p-8 lg:p-12 rounded-[3.5rem] border border-navy/5 shadow-sm space-y-10">

                  {/* Semester & Reset Header */}
                  <div className="flex items-center justify-between gap-4 pb-8 border-b border-navy/5">
                    <ThemedSelect
                      value={calc.activeSemester}
                      options={semOptions}
                      onChange={handleSemesterSwitch}
                    />
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy/5 border border-navy/5">
                      {activeCourses.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => calc.setCurrentCourseIndex(i)}
                          className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${i === calc.currentCourseIndex ? 'w-6 bg-navy' : 'w-1.5 bg-navy/10 hover:bg-navy/30'
                            }`}
                          title={`Jump to ${activeCourses[i].code}`}
                        />
                      ))}
                    </div>
                    <button
                      onClick={() => calc.handleReset()}
                      className="p-3 rounded-2xl bg-soft-pink/10 text-red-500 hover:bg-soft-pink/20 transition-all border border-soft-pink/20"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={calc.currentCourseIndex}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="text-center mb-8">
                        <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-navy/70 block mb-1">
                          Step {calc.currentCourseIndex + 1} of {activeCourses.length}
                        </span>
                        <h2 className="text-3xl italic font-serif leading-tight">Subject Entry</h2>
                      </div>

                      {currentCourse && (
                        <CourseCard
                          course={currentCourse}
                          marks={calc.marks[calc.activeSemester]?.[currentCourse.id] || { courseId: currentCourse.id, ca: 0, ese: 0 }}
                          onChange={(m) => calc.handleMarkChange(calc.activeSemester, currentCourse.id, m)}
                        />
                      )}

                      <div className="mt-10 flex justify-between gap-4">
                        <button
                          disabled={calc.currentCourseIndex === 0}
                          onClick={() => {
                            playBufferedSound(navSound, 0.2);
                            calc.prevCourse();
                          }}
                          className="flex-1 py-4 border-2 border-navy/5 hover:border-navy/10 rounded-2xl text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-2 transition-all disabled:opacity-20"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Previous
                        </button>
                        {calc.currentCourseIndex === activeCourses.length - 1 ? (
                          <button
                            onClick={handleFinalize}
                            className="flex-[2] bg-sage text-navy py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:brightness-95 transition-all shadow-lg shadow-sage/20 border-2 border-sage"
                          >
                            Finalize <CheckCircle2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              playBufferedSound(navSound, 0.3);
                              calc.nextCourse();
                            }}
                            className="flex-[2] bg-navy text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-navy/90 transition-all shadow-xl shadow-navy/10"
                          >
                            Next <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-8 p-8 rounded-[2.5rem] bg-navy/5 border border-navy/5 flex gap-6 items-center">
                  <div className="w-10 h-10 rounded-xl bg-navy/10 flex items-center justify-center shrink-0">
                    <Info className="text-navy w-5 h-5" />
                  </div>
                  <p className="text-navy/80 text-xs font-medium leading-relaxed">Passing requires 35% in ESE and 45% overall as per SVU R-2025 standards.</p>
                </div>
              </div>

              {/* Minimal Entry Sidebar: Projected SGPA Only */}
              <div className="lg:w-[400px] lg:sticky lg:top-32 space-y-6 pt-10">
                <div className="bg-navy rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                  <div className="relative z-10 space-y-6 text-center">
                    <div className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/10">
                      <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/80">Projected SGPA</span>
                    </div>
                    <div className="text-[7rem] font-serif text-sage leading-none tracking-tighter drop-shadow-[0_4px_12px_rgba(255,255,255,0.15)]">
                      {currentSemSGPA.toFixed(2)}
                    </div>
                    <div className="pt-4 space-y-6">
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          animate={{ width: `${((calc.currentCourseIndex + 1) / activeCourses.length) * 100}%` }}
                          className="h-full bg-sage shadow-[0_0_15px_rgba(197,216,170,0.5)]"
                        />
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white leading-relaxed">
                          Semester {calc.activeSemester} Analysis
                        </div>
                        <div className="h-4 w-[1px] bg-white/30" />
                        <div className="text-[9px] font-bold uppercase tracking-widest text-white">
                          {calc.currentCourseIndex + 1} of {activeCourses.length} Subjects Blueprint
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Subtle Background Glow */}
                  <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-sage/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-sage/20 transition-all duration-700" />
                  <div className="absolute -top-20 -left-20 w-64 h-64 bg-soft-blue/5 rounded-full blur-[80px] pointer-events-none" />
                </div>

                <div className="p-8 rounded-[2.5rem] bg-white border border-navy/5 shadow-sm text-center">
                  <div className="w-12 h-12 bg-sage/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="text-sage w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-navy text-sm uppercase tracking-widest">Entry Focus Mode</h4>
                  <p className="text-navy/60 text-[10px] mt-2 font-medium">Dashboard insights reveal after finalization.</p>
                </div>
              </div>

            </div>
          </motion.main>
        )}

        {view === 'results' && (
          <motion.main
            key="results"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
          >
            <ResultsPage
              currentResults={calc.currentResults}
              trendData={calc.trendData}
              overallCGPA={calc.overallCGPA}
              targetCGPA={calc.targetCGPA}
              setTargetCGPA={calc.setTargetCGPA}
              targetPlanning={calc.targetPlanning}
              onBack={() => setView('calculator')}
            />
            <Footer />
          </motion.main>
        )}


      </AnimatePresence>
    </div>
  );
}

export default App;

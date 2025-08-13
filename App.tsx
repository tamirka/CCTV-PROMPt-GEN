import React, { useState, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { PromptGenerator } from './components/PromptGenerator';
import { PromptDisplay } from './components/PromptDisplay';
import { Footer } from './components/Footer';
import { generateCctvPrompt } from './services/geminiService';
import type { GeneratorOptions } from './types';
import { FilmReelIcon, CpuIcon, LayersIcon, FeatherIcon, TerminalIcon, Wand2Icon, CheckIcon, GamepadIcon, ShieldIcon } from './components/icons';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-100 tracking-wider relative mb-16">
    <span className="relative z-10 bg-gray-950 px-4">{children}</span>
    <span className="absolute top-1/2 left-0 w-full h-px bg-green-400/20" aria-hidden="true"></span>
  </h2>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-gray-900/50 border border-green-400/10 rounded-sm p-6 text-center">
    <div className="flex justify-center items-center h-16 w-16 rounded-full bg-gray-800/80 mx-auto mb-4 border border-green-400/20 text-green-400">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-100">{title}</h3>
    <p className="mt-2 text-slate-400">{description}</p>
  </div>
);

const FeaturesSection = () => (
  <section id="features">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <FeatureCard 
        icon={<FilmReelIcon className="w-8 h-8"/>} 
        title="Cinematic Accuracy" 
        description="Tailored for filmmaking, AI training, and game design with realistic details." 
      />
      <FeatureCard 
        icon={<LayersIcon className="w-8 h-8"/>} 
        title="Visual Artifact Library" 
        description="Choose from 20+ effects like frame skips, lens distortion, and glitches." 
      />
      <FeatureCard 
        icon={<CpuIcon className="w-8 h-8"/>} 
        title="Timestamp & Overlays" 
        description="Add realism with authentic camera ID tags and generated timecodes." 
      />
    </div>
  </section>
);

const HowItWorksSection = () => (
  <section id="how-it-works">
    <SectionTitle>How It Works</SectionTitle>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div className="text-center">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 border-2 border-green-400 text-green-400 font-bold text-2xl rounded-sm">1</div>
        <h3 className="text-lg font-semibold text-slate-200">Describe Your Scene</h3>
        <p className="text-slate-400 mt-1">Start with a core idea of what's happening.</p>
      </div>
       <div className="text-center">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 border-2 border-green-400 text-green-400 font-bold text-2xl rounded-sm">2</div>
        <h3 className="text-lg font-semibold text-slate-200">Choose Location & Time</h3>
        <p className="text-slate-400 mt-1">Set the environment and time to build context.</p>
      </div>
       <div className="text-center">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 border-2 border-green-400 text-green-400 font-bold text-2xl rounded-sm">3</div>
        <h3 className="text-lg font-semibold text-slate-200">Add Visual Glitches</h3>
        <p className="text-slate-400 mt-1">Select artifacts for authentic CCTV realism.</p>
      </div>
       <div className="text-center">
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-green-500 text-gray-950 font-bold text-2xl rounded-sm"><CheckIcon className="w-8 h-8"/></div>
        <h3 className="text-lg font-semibold text-slate-200">Get Your AI-Ready Prompt</h3>
        <p className="text-slate-400 mt-1">Instantly receive a detailed, ready-to-use prompt.</p>
      </div>
    </div>
  </section>
);

const UseCasesSection = () => (
  <section id="use-cases">
    <SectionTitle>Primary Use Cases</SectionTitle>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="border border-green-900/80 bg-gray-900 p-4 rounded-sm flex items-center gap-4">
        <FilmReelIcon className="w-6 h-6 text-green-400 flex-shrink-0"/>
        <p className="text-slate-300">Filmmaking & Pre-vis</p>
      </div>
      <div className="border border-green-900/80 bg-gray-900 p-4 rounded-sm flex items-center gap-4">
        <CpuIcon className="w-6 h-6 text-green-400 flex-shrink-0"/>
        <p className="text-slate-300">AI Scene Simulation</p>
      </div>
      <div className="border border-green-900/80 bg-gray-900 p-4 rounded-sm flex items-center gap-4">
        <LayersIcon className="w-6 h-6 text-green-400 flex-shrink-0"/>
        <p className="text-slate-300">VFX & Asset Testing</p>
      </div>
      <div className="border border-green-900/80 bg-gray-900 p-4 rounded-sm flex items-center gap-4">
        <FeatherIcon className="w-6 h-6 text-green-400 flex-shrink-0"/>
        <p className="text-slate-300">Creative Writing</p>
      </div>
      <div className="border border-green-900/80 bg-gray-900 p-4 rounded-sm flex items-center gap-4">
        <GamepadIcon className="w-6 h-6 text-green-400 flex-shrink-0"/>
        <p className="text-slate-300">Game Development</p>
      </div>
      <div className="border border-green-900/80 bg-gray-900 p-4 rounded-sm flex items-center gap-4">
        <ShieldIcon className="w-6 h-6 text-green-400 flex-shrink-0"/>
        <p className="text-slate-300">Security Training</p>
      </div>
    </div>
  </section>
);


const App: React.FC = () => {
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const generatorRef = useRef<HTMLElement>(null);

  const handleGenerate = useCallback(async (options: GeneratorOptions) => {
    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');
    try {
      const prompt = await generateCctvPrompt(options);
      setGeneratedPrompt(prompt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const scrollToGenerator = () => {
    generatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-slate-300 font-mono flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-16 md:py-24 space-y-24 md:space-y-32">
        {/* Hero Section */}
        <section className="text-center pt-8 md:pt-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-100 leading-tight tracking-wide">
            Generate <span className="text-green-400" style={{textShadow: '0 0 10px rgba(74, 222, 128, 0.5)'}}>Hyper-Realistic</span><br/>CCTV Scene Prompts.
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-400">
            Build scenes with accurate timestamps, camera artifacts, and surveillance realism — in seconds.
          </p>
          <div className="mt-10">
            <button
              onClick={scrollToGenerator}
              className="px-8 py-4 bg-green-500 text-gray-950 font-bold rounded-sm hover:bg-green-400 transition-all duration-300 text-lg shadow-[0_0_15px_rgba(74,222,128,0.4)] hover:shadow-[0_0_25px_rgba(74,222,128,0.6)]">
              [ Try the Generator ]
            </button>
          </div>
        </section>

        <FeaturesSection />

        <HowItWorksSection />
        
        {/* Demo Generator Section */}
        <section id="generator" ref={generatorRef}>
           <SectionTitle>Live Generator</SectionTitle>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-gray-900/50 border border-green-400/10 p-6 rounded-sm">
              <h3 className="text-2xl font-bold text-green-400 mb-4 flex items-center gap-3">
                <Wand2Icon className="w-8 h-8"/>
                1. Configure Scene
              </h3>
              <PromptGenerator onGenerate={handleGenerate} isLoading={isLoading} />
            </div>
            <div className="bg-gray-900/50 border border-green-400/10 p-6 rounded-sm">
               <h3 className="text-2xl font-bold text-slate-300 mb-4 flex items-center gap-3">
                <TerminalIcon className="w-8 h-8"/>
                2. Get AI-Generated Output
              </h3>
              <PromptDisplay prompt={generatedPrompt} isLoading={isLoading} error={error} />
            </div>
          </div>
        </section>

        <UseCasesSection />

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Start Generating Prompts Now.
          </h2>
          <div className="mt-8">
            <button
              onClick={scrollToGenerator}
              className="px-8 py-4 bg-green-500 text-gray-950 font-bold rounded-sm hover:bg-green-400 transition-all duration-300 text-lg shadow-[0_0_15px_rgba(74,222,128,0.4)] hover:shadow-[0_0_25px_rgba(74,222,128,0.6)]">
              [ Try the Generator ]
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
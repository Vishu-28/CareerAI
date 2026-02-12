import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import InputForm from './components/InputForm';
import RoadmapDisplay from './components/RoadmapDisplay';
import CareerSuggestions from './components/CareerSuggestions';
import type { RecommendationResponse } from './services/generatorService';

function App() {
  const [roadmapData, setRoadmapData] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = (data: RecommendationResponse) => {
    setRoadmapData(data);
    // Smooth scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById('results-section');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleReset = () => {
    setRoadmapData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary-100 selection:text-primary-900">

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-primary-600 to-emerald-400 p-2 rounded-lg">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
              AI Career Advisor
            </h1>
          </div>
          {roadmapData && (
            <button
              onClick={handleReset}
              className="text-sm font-medium text-gray-500 hover:text-primary-600 transition-colors"
            >
              Start New Search
            </button>
          )}
        </div>
      </header>

      <main className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto space-y-16">

          {/* Hero Section */}
          {!roadmapData && (
            <div className="text-center max-w-3xl mx-auto space-y-6 mb-12">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900"
              >
                Discover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-emerald-400">Perfect Career</span> Path
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-lg text-gray-600"
              >
                Our AI analyzes your skills, interests, and goals to build a personalized roadmap just for you.
              </motion.p>
            </div>
          )}

          {/* Form Section */}
          <div className={`${roadmapData ? 'hidden' : 'block'}`}>
            <InputForm
              onRoadmapGenerated={handleGenerate}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          </div>

          {/* Results Section */}
          <AnimatePresence>
            {roadmapData && (
              <motion.div
                id="results-section"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="space-y-16"
              >
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-sm font-medium border border-green-100">
                    <Sparkles size={16} /> Analysis Complete
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Your Personalized Results</h2>
                </div>

                <CareerSuggestions data={roadmapData} />

                <div className="relative">
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-slate-50 px-4 text-sm text-gray-500 flex items-center gap-2">
                      Detailed Breakdown <ArrowRight size={16} />
                    </span>
                  </div>
                </div>

                <RoadmapDisplay data={roadmapData} />

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
          <p>© 2024 AI Career Advisor. Powered by Advanced Logic.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;

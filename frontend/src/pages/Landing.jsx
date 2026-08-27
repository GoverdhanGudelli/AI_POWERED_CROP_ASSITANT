import { Link } from 'react-router-dom';
import { Sprout, BrainCircuit, ShieldCheck, TrendingUp } from 'lucide-react';

export default function Landing() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium mb-8">
          <Sprout className="h-5 w-5" />
          <span>Next-Generation Agricultural Intelligence</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
          Optimize Your Yield with <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">AI-Powered Agronomy</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10">
          AgriAdviser uses Gemini AI to analyze your soil, climate, and crop symptoms to deliver hyper-specific, actionable farming recommendations.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/auth" className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors shadow-lg shadow-green-200">
            Get Started Free
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Smarter Farming, Better Results</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6">
                <BrainCircuit className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI Crop Engine</h3>
              <p className="text-slate-600">Get data-driven recommendations on crop selection and fertilizer scheduling tailored to your exact soil type and region.</p>
            </div>
            
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center hover:shadow-md transition-shadow">
              <div className="bg-amber-100 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Disease Simulator</h3>
              <p className="text-slate-600">Input observed symptoms and let our AI diagnose potential threats and provide immediate treatment protocols.</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center hover:shadow-md transition-shadow">
              <div className="bg-green-100 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Yield Optimization</h3>
              <p className="text-slate-600">Improve your bottom line with resource management strategies and cost-impact estimates for every action step.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

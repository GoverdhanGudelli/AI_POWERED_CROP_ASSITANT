import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import AdvisoryForm from '../components/AdvisoryForm';
import AdvisoryResult from '../components/AdvisoryResult';
import Spinner from '../components/Spinner';

export default function GenerateAdvisory() {
  const [searchParams] = useSearchParams();
  const farmId = searchParams.get('farmId');
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFarms = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/farms`, {
          headers: { 'Authorization': `Bearer ${session.access_token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setFarms(data);
        }
      } catch (err) {
        console.error("Error fetching farms:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFarms();
  }, []);

  const handleGenerate = async (data) => {
    setGenerating(true);
    setError(null);
    setResult(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/advisories/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate advisory');
      }

      const newAdvisory = await response.json();
      
      // We append the farm name to match the UI requirements
      const farm = farms.find(f => f.id === data.farm_id);
      setResult({ ...newAdvisory, farms: { name: farm?.name } });
      
    } catch (err) {
      setError(err.message);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <Spinner className="mt-20" />;

  if (farms.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">No Farms Found</h2>
        <p className="text-slate-500 mb-6">You need to register a farm before generating an advisory.</p>
        <button onClick={() => navigate('/farms/new')} className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium">Add Farm</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">AI Crop Advisory Engine</h1>
        <p className="text-slate-500 mt-2">Enter your current field conditions and let Gemini generate a hyper-specific action plan.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <AdvisoryForm 
            farms={farms} 
            onSubmit={handleGenerate} 
            isLoading={generating} 
            defaultFarmId={farmId}
          />
        </div>
        <div className="lg:col-span-7">
          {generating ? (
            <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-2xl border border-slate-200 p-12 min-h-[400px]">
              <Spinner className="!h-10 !w-10 text-green-600 mb-4" />
              <p className="text-slate-600 font-medium">Analyzing environmental data...</p>
              <p className="text-slate-400 text-sm mt-2">Gemini is generating your personalized strategy.</p>
            </div>
          ) : result ? (
            <AdvisoryResult result={result} />
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-2xl border border-slate-200 p-12 min-h-[400px] text-center">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                <span className="text-4xl">🌱</span>
              </div>
              <h3 className="text-lg font-bold text-slate-700">Ready for Analysis</h3>
              <p className="text-slate-500 mt-2 text-sm max-w-xs">Fill out the form on the left to receive scientifically accurate farming advice based on your specific conditions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

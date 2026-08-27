import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import AdvisoryResult from '../components/AdvisoryResult';
import Spinner from '../components/Spinner';
import { ArrowLeft, Calendar, FileText } from 'lucide-react';

export default function AdvisoryDetail() {
  const { id } = useParams();
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdvisory = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/advisories/${id}`, {
          headers: { 'Authorization': `Bearer ${session.access_token}` }
        });

        if (!response.ok) throw new Error('Failed to fetch advisory details');
        
        const data = await response.json();
        setAdvisory(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAdvisory();
  }, [id]);

  if (loading) return <Spinner className="mt-20" />;
  
  if (error || !advisory) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Advisory Not Found</h2>
        <p className="text-slate-500 mb-6">{error || 'This report may have been deleted or does not exist.'}</p>
        <Link to="/dashboard" className="text-green-600 hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-6">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-wrap gap-6 justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{advisory.query_type}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
            <span className="flex items-center gap-1"><FileText className="h-4 w-4" /> Farm: {advisory.farms?.name}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {new Date(advisory.created_at).toLocaleString()}</span>
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm max-w-sm">
          <p className="font-semibold text-slate-700 mb-1">Input Parameters:</p>
          <p className="text-slate-600">Season: {advisory.input_data.season}</p>
          <p className="text-slate-600">Climate: {advisory.input_data.climate}</p>
          <p className="text-slate-600 truncate mt-1 italic">"{advisory.input_data.observations}"</p>
        </div>
      </div>

      <AdvisoryResult result={advisory} />
    </div>
  );
}

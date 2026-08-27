import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import FarmCard from '../components/FarmCard';
import Spinner from '../components/Spinner';
import { PlusCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [farms, setFarms] = useState([]);
  const [advisories, setAdvisories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const token = session.access_token;
      const headers = { 'Authorization': `Bearer ${token}` };
      const baseUrl = import.meta.env.VITE_API_BASE_URL;

      try {
        const [farmsRes, advisoriesRes] = await Promise.all([
          fetch(`${baseUrl}/farms`, { headers }),
          fetch(`${baseUrl}/advisories`, { headers })
        ]);

        if (farmsRes.ok) setFarms(await farmsRes.json());
        if (advisoriesRes.ok) setAdvisories(await advisoriesRes.json());
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Spinner className="mt-20" />;

  return (
    <div className="space-y-12 fade-in">
      <div>
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Farms</h1>
            <p className="text-slate-500 mt-1">Manage your registered agricultural profiles.</p>
          </div>
          <Link 
            to="/farms/new" 
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <PlusCircle className="h-5 w-5" />
            Add Farm
          </Link>
        </div>

        {farms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
            <div className="mx-auto bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Sprout className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">No farms registered yet</h3>
            <p className="text-slate-500 mb-6">Create your first farm profile to start receiving AI advisories.</p>
            <Link to="/farms/new" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg font-medium transition-colors">
              <PlusCircle className="h-5 w-5" />
              Register a Farm
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {farms.map(farm => <FarmCard key={farm.id} farm={farm} />)}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-6 tracking-tight">Recent Advisories</h2>
        {advisories.length === 0 ? (
          <p className="text-slate-500">No advisories generated yet.</p>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <ul className="divide-y divide-slate-100">
              {advisories.map(adv => (
                <li key={adv.id}>
                  <Link to={`/advisory/${adv.id}`} className="block hover:bg-slate-50 transition-colors p-6 group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-xl text-green-700">
                          <FileText className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-lg group-hover:text-green-700 transition-colors">{adv.query_type}</p>
                          <p className="text-sm text-slate-500 flex items-center gap-2">
                            <span>Farm: {adv.farms?.name || 'Unknown'}</span>
                            <span>•</span>
                            <span>{new Date(adv.created_at).toLocaleDateString()}</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-right hidden sm:block">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                          Confidence: {adv.ai_response?.confidence_score}%
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

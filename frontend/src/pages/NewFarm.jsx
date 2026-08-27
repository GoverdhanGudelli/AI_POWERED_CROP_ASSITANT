import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { farmSchema } from '../lib/validations';
import { supabase } from '../lib/supabase';
import Spinner from '../components/Spinner';

export default function NewFarm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(farmSchema),
    defaultValues: { soil_type: 'Loamy' }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session.access_token;
      
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/farms`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create farm');
      }

      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Register New Farm</h1>
        <p className="text-slate-500 mt-2">Add details about your land to receive tailored AI recommendations.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Farm Name</label>
            <input 
              type="text" 
              {...register('name')} 
              placeholder="e.g. North Valley Plot"
              className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location / Region</label>
            <input 
              type="text" 
              {...register('location')} 
              placeholder="e.g. Central Valley, California"
              className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
            />
            {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Soil Type</label>
              <select 
                {...register('soil_type')}
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
              >
                <option value="Clay">Clay</option>
                <option value="Sandy">Sandy</option>
                <option value="Loamy">Loamy</option>
                <option value="Silt">Silt</option>
                <option value="Peat">Peat</option>
              </select>
              {errors.soil_type && <p className="text-red-500 text-sm mt-1">{errors.soil_type.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Size (Hectares)</label>
              <input 
                type="number" 
                step="0.1"
                {...register('size_hectares', { valueAsNumber: true })} 
                placeholder="e.g. 5.5"
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
              />
              {errors.size_hectares && <p className="text-red-500 text-sm mt-1">{errors.size_hectares.message}</p>}
            </div>
          </div>
        </div>

        <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
          <button 
            type="button" 
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="flex justify-center items-center py-2 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-70 transition-colors"
          >
            {loading ? <Spinner className="!h-5 !w-5 text-white" /> : "Save Farm Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { advisoryRequestSchema } from '../lib/validations';
import Spinner from './Spinner';

export default function AdvisoryForm({ farms, onSubmit, isLoading, defaultFarmId }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(advisoryRequestSchema),
    defaultValues: {
      farm_id: defaultFarmId || (farms.length > 0 ? farms[0].id : ''),
      query_type: 'Yield Optimization',
      season: 'Spring',
      climate: '',
      observations: ''
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Select Farm</label>
          <select 
            {...register('farm_id')} 
            className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
          >
            <option value="">-- Choose a Farm --</option>
            {farms.map(f => (
              <option key={f.id} value={f.id}>{f.name} ({f.location})</option>
            ))}
          </select>
          {errors.farm_id && <p className="text-red-500 text-sm mt-1">{errors.farm_id.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Target Goal</label>
          <select 
            {...register('query_type')}
            className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
          >
            <option value="Crop Selection">Crop Selection</option>
            <option value="Disease Diagnosis">Disease Diagnosis</option>
            <option value="Yield Optimization">Yield Optimization</option>
          </select>
          {errors.query_type && <p className="text-red-500 text-sm mt-1">{errors.query_type.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Current Season</label>
            <select 
              {...register('season')}
              className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
            >
              <option value="Spring">Spring</option>
              <option value="Summer">Summer</option>
              <option value="Autumn">Autumn</option>
              <option value="Winter">Winter</option>
              <option value="Monsoon">Monsoon</option>
            </select>
            {errors.season && <p className="text-red-500 text-sm mt-1">{errors.season.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Climate / Region Details</label>
            <input 
              type="text" 
              {...register('climate')} 
              placeholder="e.g. Arid, High rainfall, Frost prone"
              className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none"
            />
            {errors.climate && <p className="text-red-500 text-sm mt-1">{errors.climate.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Specific Observations / Symptoms</label>
          <textarea 
            {...register('observations')} 
            rows={4}
            placeholder="Describe what you see in the field. (e.g. Yellowing leaves with brown spots on the lower half of tomato plants...)"
            className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow outline-none resize-y"
          />
          {errors.observations && <p className="text-red-500 text-sm mt-1">{errors.observations.message}</p>}
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-70 transition-colors"
      >
        {isLoading ? <Spinner className="!h-5 !w-5 text-white" /> : "Analyze & Generate Advisory"}
      </button>
    </form>
  );
}

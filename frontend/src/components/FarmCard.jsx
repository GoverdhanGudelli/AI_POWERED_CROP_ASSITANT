import { MapPin, Maximize, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FarmCard({ farm }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-green-500 transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out" />
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">{farm.name}</h3>
          <div className="flex items-center text-slate-500 text-sm gap-1">
            <MapPin className="h-4 w-4" />
            <span>{farm.location}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-slate-50 p-3 rounded-lg flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-md">
            <Droplets className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Soil Type</p>
            <p className="font-semibold text-slate-800">{farm.soil_type}</p>
          </div>
        </div>
        <div className="bg-slate-50 p-3 rounded-lg flex items-center gap-3">
          <div className="bg-amber-100 p-2 rounded-md">
            <Maximize className="h-5 w-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Size</p>
            <p className="font-semibold text-slate-800">{farm.size_hectares} ha</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Link 
          to={`/advisory/generate?farmId=${farm.id}`}
          className="block w-full text-center bg-slate-900 text-white font-medium py-2.5 rounded-lg hover:bg-slate-800 transition-colors"
        >
          Generate Advisory
        </Link>
      </div>
    </div>
  );
}
